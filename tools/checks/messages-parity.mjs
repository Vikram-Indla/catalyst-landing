import { existsSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";

import { readJson, readText, report, runIfEntry, walk } from "./lib.mjs";

const sharedFiles = new Set(["shell", "errors", "states"]);

function keysOf(value, prefix = "") {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keysOf(child, prefix ? `${prefix}.${key}` : key),
  );
}

function consumedOperationTags(root) {
  return walk(join(root, "server/api"))
    .filter((file) => /\.ts$/.test(file) && !/\.test\.ts$/.test(file))
    .flatMap((file) =>
      [...readText(file).matchAll(/@operation\s+([\w.]+)/g)].map((match) => match[1]),
    );
}

function consumedErrorCodes(root) {
  const codes = new Set();
  const contract = join(root, "server/api/openapi.json");
  if (!existsSync(contract)) return codes;
  const tags = consumedOperationTags(root);
  for (const methods of Object.values(readJson(contract).paths ?? {})) {
    for (const operation of Object.values(methods)) {
      if (!tags.includes(operation.operationId)) continue;
      for (const code of operation["x-error-codes"] ?? []) codes.add(code);
    }
  }
  return codes;
}

function fileViolations(root, file, features) {
  const name = basename(file, ".json");
  const found = [];
  if (!sharedFiles.has(name) && !features.has(name))
    found.push(`messages/*/${file}: not a feature folder or a shared surface`);
  const enFile = join(root, "messages/en", file);
  const arFile = join(root, "messages/ar", file);
  if (!existsSync(enFile) || !existsSync(arFile))
    return [...found, `messages/*/${file}: present in one locale only`];
  const enKeys = new Set(keysOf(readJson(enFile)));
  const arKeys = new Set(keysOf(readJson(arFile)));
  for (const key of enKeys) if (!arKeys.has(key)) found.push(`messages/ar/${file}: missing ${key}`);
  for (const key of arKeys) if (!enKeys.has(key)) found.push(`messages/en/${file}: missing ${key}`);
  return found;
}

function errorCodeViolations(root) {
  const errorsFile = join(root, "messages/en/errors.json");
  const errorKeys = new Set(existsSync(errorsFile) ? Object.keys(readJson(errorsFile)) : []);
  return [...consumedErrorCodes(root)]
    .filter((code) => !errorKeys.has(code))
    .map((code) => `messages/en/errors.json: no message for the consumed code ${code}`);
}

/** en and ar hold the same keys; file names are features; every consumed error code has a key (RULE-003 §4). */
export function main(root) {
  const en = join(root, "messages/en");
  const ar = join(root, "messages/ar");
  const files = new Set(
    [...readdirSync(en), ...readdirSync(ar)].filter((file) => file.endsWith(".json")),
  );
  const featuresDir = join(root, "features");
  const features = new Set(existsSync(featuresDir) ? readdirSync(featuresDir) : []);
  const found = [...files].flatMap((file) => fileViolations(root, file, features));
  return report("messages-parity", [...found, ...errorCodeViolations(root)]);
}

runIfEntry(import.meta.url, main);
