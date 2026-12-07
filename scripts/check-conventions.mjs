// Regras do front que antes eram só texto (CLAUDE.md, .claude/instructions) e agora rodam no CI
// (AUDIT-TXT). Uso: `npm run lint:conventions`. Sai com código 1 e lista o que quebrou.
//
// Para aceitar um caso novo, mude o teto ou a allowlist abaixo no mesmo PR, com o motivo no commit.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const SRC = "src";

// legacy.css está congelado: só pode diminuir. Ao encolher, baixe o teto.
const LEGACY_CSS = "src/styles/legacy.css";
const LEGACY_CSS_MAX_BYTES = 169044;

// Cor escrita à mão em JS/JSX (hex entre aspas, rgb(), hsl()). As cores vêm de tokens.css.
// Teto por arquivo com o que existe hoje; arquivo novo não entra.
// Hex conta se vier colado a aspas/crase, ou se tiver letra (para não pegar "#4741" de work item).
const COLOR =
  /["'`]#[0-9a-fA-F]{3,8}\b|(?<![\w&])#(?=[0-9a-fA-F]*[a-fA-F])[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/g;
const stripComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const COLOR_ALLOWLIST = {
  "src/app/ShellLayout.jsx": 3,
  "src/components/charts/Charts.jsx": 11, // paleta dos gráficos
  "src/components/ThemeSwitcher.jsx": 3, // amostras das paletas
  "src/components/tweaks/TweaksPanel.jsx": 51, // painel de ajustes de dev
  "src/features/auth/LoginScreen.jsx": 1, // fallback de var(--color-error, ...)
  "src/features/auth/SignupScreen.jsx": 1,
  "src/features/integrations/IntegrationTab.jsx": 14,
  "src/features/onboarding/OnboardingScreen.jsx": 3,
};

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const rel = (p) => relative(".", p).split(sep).join("/");
const files = walk(SRC).map(rel);
const errors = [];

for (const f of files) {
  if (/\.tsx?$/.test(f)) errors.push(`${f}: o projeto é JavaScript puro, sem TypeScript`);
  if (f.endsWith(".module.css")) errors.push(`${f}: sem CSS Modules; use utilitários do Tailwind`);
  if (!/\.(js|jsx)$/.test(f)) continue;
  const text = readFileSync(f, "utf8");
  if (/(?:from\s+|import\s*\()["'][^"']*services\/api(?:\.js)?["']/.test(text)) {
    errors.push(`${f}: services/api.js foi removido; use core/api/client.js e features/<x>/api.js`);
  }
  const colors = (stripComments(text).match(COLOR) || []).length;
  const max = COLOR_ALLOWLIST[f] ?? 0;
  if (colors > max) {
    errors.push(
      `${f}: ${colors} cor(es) escrita(s) à mão (teto ${max}); use as variáveis de src/styles/tokens.css`,
    );
  }
}

const legacy = statSync(LEGACY_CSS).size;
if (legacy > LEGACY_CSS_MAX_BYTES) {
  errors.push(
    `${LEGACY_CSS}: ${legacy} bytes, acima do teto ${LEGACY_CSS_MAX_BYTES}; CSS novo vai em Tailwind`,
  );
}

if (errors.length) {
  console.error("Convenções do andromeda-ui:\n" + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log(`Convenções do andromeda-ui: ok (${files.length} arquivos)`);
