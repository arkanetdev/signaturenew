export default [
  {
    files: ["storefront/*.{js,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      globals: Object.fromEntries(
        "window document location scrollY addEventListener fetch FormData URL URLSearchParams process console"
          .split(" ")
          .map((k) => [k, "readonly"]),
      ),
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-constant-condition": "error",
      "no-redeclare": "error",
      "no-fallthrough": "error",
      eqeqeq: "error",
    },
  },
];
