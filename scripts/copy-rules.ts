import ts from "typescript";

/** Names that must never appear on screen. Add to this list. */
export const bannedNames: string[] = [];

const rules: [RegExp, string][] = [
  [/[–—]/, "en or em dash"],
  [/\btokens?\b/i, "say credits"],
  [/\b(19|20)\d{2}\b/, "a year"],
];

/** Checks only words people can read: JSX text and strings. Not code names. */
export function checkCopy(fileName: string, source: string) {
  const problems: string[] = [];
  const file = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const visit = (node: ts.Node) => {
    if (ts.isImportDeclaration(node)) return;
    if (ts.isJsxText(node) || ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
      const text = node.text;
      const line = file.getLineAndCharacterOfPosition(node.getStart()).line + 1;
      for (const [pattern, why] of rules) if (pattern.test(text)) problems.push(`${fileName}:${line} ${why}`);
      for (const name of bannedNames) if (text.toLowerCase().includes(name.toLowerCase())) problems.push(`${fileName}:${line} banned name`);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return problems;
}
