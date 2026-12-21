import { defineCliConfig } from "sanity/cli"

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
  typegen: {
    path: "./{app,features,components,lib,sanity}/**/*.{ts,tsx}",
    schema: "./sanity/schema.json",
    generates: "./sanity/sanity-types.ts",
    overloadClientMethods: true,
  },
})
