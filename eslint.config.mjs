import tseslint from "typescript-eslint";

export default [
  { ignores: ["**/dist/", "**/node_modules/", "openspec/", ".*/"] },
  ...tseslint.configs.recommended,
];
