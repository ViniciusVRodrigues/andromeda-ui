# features/dashboard

O dashboard é `v2/DashboardsPage.jsx`: três telas montadas pelas permissões, sub-abas, Resumo personalizável e
dados dos endpoints `/v1/dashboards/*`. A rota `dashboard` (com a casca, `DashboardRoute` em `App.jsx`, que passa
`onNavigate`) e o modo só-dashboard (sem permissão de gestão, `DashboardOnly`, que passa `onLogout`) renderizam a
mesma página. Tudo o que importa está em `v2/CLAUDE.md`.

## Por que a pasta ainda se chama `v2/`

Mover para cá mexe em ≈130 imports relativos em 32 arquivos que correções paralelas também tocam. Fica para uma limpeza à parte; não crie nada novo fora de `v2/`.

## Dados de teste

O mundo simulado que gera os dados de teste vive em `scripts/dashboards-v2-sim/` (fora de `src/`,
fora do build). Só `scripts/gen-dashboards-v2-fixtures.mjs` o usa, para gerar as fixtures dos e2e em
`e2e/fixtures/dashboards-v2/` (ver "Verificação" em `v2/CLAUDE.md`).
