// Add an app/package scope here when its workspace is introduced.
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-empty": [2, "never"],
    "scope-case": [2, "always", "kebab-case"],
    "scope-enum": [
      2,
      "always",
      [
        "web",
        "ui",
        "eslint",
        "typescript",
        "repo",
        "deps",
        "ci",
        "docs",
        "release",
      ],
    ],
  },
}
