import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // As demos restauram o estado salvo em sessionStorage dentro de useEffect
    // (só existe no navegador). O padrão é intencional e as demos não devem ser
    // alteradas no redesign, então a regra vira aviso apenas nesses arquivos.
    files: ["src/components/demos/AiDemo.tsx", "src/components/demos/FlowDemo.tsx"],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
