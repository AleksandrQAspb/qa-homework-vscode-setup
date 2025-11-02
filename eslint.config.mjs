import js from "@eslint/js";
import globals from "globals";

export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: globals.node,
    },
    rules: {
      ...js.configs.recommended.rules,
      "no-debugger": "off",  // Разрешить debugger для отладки
      "indent": ["error", 2],
      "quotes": ["error", "single"],
    },
  },
];