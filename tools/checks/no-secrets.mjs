import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { basename, join } from "node:path";

import { readText, rel, report, runIfEntry, walk } from "./lib.mjs";

const patterns = [
  [/\bsb_secret_[A-Za-z0-9_]{8,}/, "an issuer secret key"],
  [/\bsk_(live|test)_[A-Za-z0-9]{8,}/, "a payment secret key"],
  [/\bAKIA[0-9A-Z]{16}\b/, "an AWS access key"],
  [/-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/, "a private key"],
  [/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/, "a JWT"],
  [/\bghp_[A-Za-z0-9]{30,}/, "a GitHub token"],
  [/(password|secret|token)\s*[:=]\s*["'][^"'\s]{12,}["']/i, "a credential literal"],
];

const secretShaped = /^(?:export\s+)?([A-Z0-9_]*_(?:PASSWORD|KEY|TOKEN|SECRET))\s*=\s*(.*)$/;
const publicValues = new Set();

function envExampleViolations(root) {
  const path = join(root, ".env.example");
  if (!existsSync(path)) return [];
  return readText(path)
    .split("\n")
    .flatMap((line, index) => {
      const match = secretShaped.exec(line.trim());
      const value = match?.[2].replace(/^["']|["']$/g, "").trim();
      if (!match || !value || publicValues.has(match[1])) return [];
      return [
        `.env.example:${index + 1}: ${match[1]} is named like a secret and must be left empty`,
      ];
    });
}

const scanned = [
  "app",
  "features",
  "server",
  "lib",
  "packages",
  "e2e",
  "tools",
  "messages",
  ".github",
  ".husky",
];
const skippedFiles = new Set(["package-lock.json", "openapi.json", "tokens.css"]);
const textFile = /\.(ts|tsx|mjs|json|css|yml|yaml|md|sh)$/;

function trackedEnvFiles(root) {
  try {
    const output = execFileSync("git", ["ls-files", "--", ".env", ".env.*"], {
      cwd: root,
      encoding: "utf8",
    });
    return output.split("\n").filter((line) => line && line !== ".env.example");
  } catch {
    return [];
  }
}

function isScanned(root, file) {
  const path = rel(root, file);
  if (path.includes("selftest/plants") || skippedFiles.has(basename(file))) return false;
  return textFile.test(file) || file.includes(".husky");
}

function fileViolations(root, file) {
  const path = rel(root, file);
  const text = readText(file);
  return patterns
    .map(([pattern, label]) => [pattern.exec(text), label])
    .filter(([match]) => match)
    .map(
      ([match, label]) =>
        `${path}:${text.slice(0, match.index).split("\n").length}: looks like ${label}`,
    );
}

/**
 * No secret in the tree; no `.env*` tracked but `.env.example`, and no value there for a name shaped like a secret
 * (RULE-001 §6): a plain word is no pattern a scanner knows.
 */
export function main(root) {
  const files = scanned
    .flatMap((dir) => walk(join(root, dir)))
    .filter((file) => isScanned(root, file));
  const found = files.flatMap((file) => fileViolations(root, file));
  for (const env of trackedEnvFiles(root)) found.push(`${env}: an environment file is tracked`);
  if (!existsSync(join(root, ".env.example"))) found.push(".env.example: missing");
  found.push(...envExampleViolations(root));
  return report("no-secrets", found);
}

runIfEntry(import.meta.url, main);
