# Inventário do texto para agentes: andromeda-ui (AUDIT-TXT, 2026-12-06)

Bytes antes e depois da poda. O texto do workspace que fala do ui (`.claude/instructions/andromeda-ui.md`, agente `andromeda-ui-engineer`, `.github/instructions/andromeda-ui.instructions.md`) está inventariado em `andromeda-workspace/docs/auditoria-texto/inventario.md`.

| Arquivo | Antes | Depois | R | C | J | D | O que saiu |
|---|---|---|---|---|---|---|---|
| `CLAUDE.md` | 13013 | ~11000 | 4 | 9 | 14 | 3 | Detalhes do e2e em Docker (estão no `scripts/e2e-docker.mjs`); lista de permissões (incompleta, sem `WORK_ITEM_MANAGE` nem `AI_ALLOCATION_APPROVE`); lista de pastas; "sem TypeScript" e "legacy.css só decresce" (agora no `lint:conventions`); "mocks removidos" (falso: `src/data/` existe); o gating por aba, que repete `canSee` |
| `src/features/dashboard/v2/CLAUDE.md` | 29672 | ~23300 | | | | | Árvore da pasta, o relato do spike de arrasto e a lista do que cada spec cobre; fica a decisão de cada um em uma linha |
| `src/features/dashboard/CLAUDE.md` | 2328 | ~950 | | | 1 | 1 | Histórico da troca (P5) |
| `src/features/auth/CLAUDE.md` | 898 | ~270 | 2 | | 2 | 3 | "Código mock 123456" e "login sem auth real" (falsos) |
| `src/features/onboarding/CLAUDE.md` | 797 | ~150 | | | 1 | 3 | `ADMIN_PREFILL` e `features/admin` (não existem) |
| `src/features/home/CLAUDE.md` | 496 | apagado | 2 | | | | Descrevia a tela, sem regra |
| `.claude/settings.json` | 39 | 39 | | | 1 | | |

## Regras do texto que viraram checagem
`npm run lint:conventions` (`scripts/check-conventions.mjs`) roda no job Formatação do CI. Ele barra:
- TypeScript;
- CSS Modules;
- import de `services/api`;
- cor escrita à mão em JS/JSX, com teto por arquivo para as de hoje;
- `legacy.css` acima de 169044 bytes.

Ficaram fora de checagem:
- Import entre features: 47 casos hoje, então não vale como regra.
- `can(...)` com código de permissão em vez de id de aba: pede análise de fluxo.
