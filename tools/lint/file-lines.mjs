const isBlank = (text) => text.trim() === "";

function commentOnly(lines, comments) {
  const found = new Set();
  for (const { loc } of comments)
    for (let line = loc.start.line; line <= loc.end.line; line += 1) {
      const from = line === loc.start.line ? loc.start.column : 0;
      const to = line === loc.end.line ? loc.end.column : undefined;
      const text = lines[line - 1];
      const rest = text.slice(0, from) + (to === undefined ? "" : text.slice(to));
      if (isBlank(rest)) found.add(line);
    }
  return found;
}

const isLink = ({ type, source }) =>
  type === "ImportDeclaration" || (type.startsWith("Export") && Boolean(source));

function wrappedImports(body) {
  const found = new Set();
  for (const { type, source, loc } of body)
    if (isLink({ type, source }))
      for (let line = loc.start.line + 1; line <= loc.end.line; line += 1) found.add(line);
  return found;
}

/** A file's length in lines of code: no blank line, no comment, and each import and re-export counted once however long its path. */
export const fileLines = {
  meta: {
    type: "suggestion",
    schema: [{ type: "integer" }],
    messages: { long: "File has too many lines ({{ count }}). Maximum allowed is {{ max }}." },
  },
  create: (context) => ({
    Program(program) {
      const { lines } = context.sourceCode;
      const max = context.options[0];
      const skipped = new Set([
        ...commentOnly(lines, context.sourceCode.getAllComments()),
        ...wrappedImports(program.body),
      ]);
      const count = lines.filter((text, at) => !isBlank(text) && !skipped.has(at + 1)).length;
      if (count > max) context.report({ node: program, messageId: "long", data: { count, max } });
    },
  }),
};
