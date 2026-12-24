import tsParser from "@typescript-eslint/parser";
export default [{
  files: ["**/*.ts", "**/*.tsx"],
  languageOptions: { parser: tsParser, parserOptions: { sourceType: "module", ecmaVersion: "latest" } },
  rules: { "no-debugger": "error", "no-constant-condition": "error" }
}];
