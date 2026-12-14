import { config } from "@vaad/eslint-config/react-internal"
import { config as shadcnConfig } from "@vaad/eslint-config/shadcn"

export default [
  ...config,
  ...shadcnConfig,
  {
    files: ["src/components/**"],
    rules: {
      "shadcn/no-restyle": "off",
      "shadcn/no-arbitrary-values": "off",
      "shadcn/require-static-classes": "off",
    },
  },
]
