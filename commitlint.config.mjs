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
        "admin",
        "partners",
        "assets",
        "auth",
        "api-client",
        "providers",
        "constants",
        "types",
        "lib",
        "location",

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
