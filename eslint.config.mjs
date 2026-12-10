import { defineConfig } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([
  ...next,
  {
    rules: {
      // Temporary: eslint-config-next 16 enables the eslint-plugin-react-hooks v7
      // rules below as errors. Existing components predate them; keep them visible
      // as warnings until the affected effects/components are refactored.
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
    },
  },
]);
