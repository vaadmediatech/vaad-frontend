import { plugin as shadcn } from "@shadcn/lint"

// Paths are relative to each consuming workspace's ESLint config.
export const config = [
  {
    files: ["**/*.{jsx,tsx}"],
    plugins: { shadcn },
    settings: {
      shadcn: {
        ui: "@vaad/ui/components",
        themeImports: ["^@vaad/ui/"],
      },
    },
    rules: {
      "shadcn/no-restyle": ["error", { allow: ["layout"] }],
      "shadcn/no-raw-colors": "error",
      "shadcn/no-arbitrary-values": ["error", { allow: ["layout"] }],
      "shadcn/no-inline-styles": "error",
      "shadcn/require-static-classes": "error",
    },
  },
]
