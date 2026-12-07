# features/auth

- Os ids de `SIGNUP_STEPS` são também os eventos do funil anônimo de telemetria (`core/telemetry/funnel.js`). Renomear um id quebra a série histórica.
- `data/providers.jsx` (OAuth) e o `OrbitWizard` são compartilhados com `features/onboarding`.
