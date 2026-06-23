# hb-support-web — Bootstrap (Design Spec)

**Date:** 2026-06-22
**Status:** Approved for planning
**Scope:** First of six sub-projects for hb-support-web. Establishes the Angular 22 SPA, theme, auth shell, and role-based routing skeleton that every later slice (Admin Chamados Kanban, Admin Clientes/Técnicos/Serviços CRUD, Técnico, Atendente, E2E) builds on top of.

## Context

`hb-support-web` is currently unimplemented (README status: "Planned"). It is the support/ticketing backoffice for the Hubinity ecosystem, serving three personas — **admin** (desktop, ticket Kanban + CRUD management), **técnico** (mobile-first, "meus chamados" + execução), **atendente** (compact, quick ticket creation) — from a single Angular SPA with role-conditioned layouts and routes.

### Design sources and how conflicts were resolved

Three sources describe this app and disagree with each other. Resolutions below are final for this and all later slices unless revisited explicitly:

- **Visual theme**: `DESIGN_CHAMADOS.md` (dark "Tech Modern" theme: `#121212` background, `#7B4DDB` primary, Montserrat) wins over both the Figma template's actual light/indigo "HelpDesk" theme and the shared `@hubinity/tailwind-preset`'s light HiBit blue/green + Inter tokens.
- **Figma file** (`Plataforma de Chamados`, Rocketseat NLW full-stack challenge template, duplicated to the user's account at fileKey `3IRahKAFfDCKGGxNcQxvMj`): used as **structural/content reference only** — screen inventory, fields, table columns, item/subtotal patterns, form fields. Not used for color/font/component-library choices. Specifically:
  - Figma's "Cliente" persona (self-service ticket creation) is treated as the visual/structural reference for the **Atendente** quick-create flow (staff-operated, not self-service) — there is no self-service customer portal in scope.
  - Figma's Admin "Chamados" screen is a sortable table; the actual build uses a **Kanban board** instead (per `DESIGN_CHAMADOS.md` and the README roadmap), using the table's columns (Id, Título/Serviço, Cliente, Técnico, Status, Valor) as the card-field reference.
  - Figma's native email/password Login/Signup screens are **not implemented** — see Auth below.
- **Admin scope**: expanded beyond the current README roadmap (tasks 4.8–4.12, which only cover the Kanban) to include full CRUD for Clientes, Técnicos, and Serviços, matching what Figma's Admin section actually contains. This is tracked as a new slice (#3 below), not yet reflected in the README task list.

## Sub-project decomposition

1. **Bootstrap** (this spec) — Angular 22 setup, theme, auth shell, role-routing skeleton, layout chrome.
2. Admin — Chamados Kanban + drag-and-drop reassignment + ticket detail.
3. Admin — Clientes / Técnicos / Serviços CRUD.
4. Técnico — "Meus chamados" mobile-first list + execução (add item/service, subtotal, finalize).
5. Atendente — quick-create chamado form.
6. E2E — Playwright across all three personas.

Each gets its own spec → plan → implementation cycle.

## Architecture

- **Angular 22**, standalone components + signals, **CSR only** (no SSR/hybrid rendering). Rationale: this is an authenticated internal backoffice sitting entirely behind Keycloak; SSR would add build/deploy complexity with no benefit for a non-public, auth-gated app.
- **Tailwind CSS 4**, CSS-first config (`@theme` block in `src/styles.css`). No dependency on `@hubinity/tailwind-preset`: it isn't published to any registry yet (publishing CI not wired up — ADR 0008), so a real Vercel deploy of this repo couldn't resolve it even via a relative path (Vercel only checks out `hb-support-web`, not sibling repos). Its color/font tokens also conflict with the dark theme chosen above. Local tokens, defined directly in this repo:

  | Token | Value |
  |---|---|
  | `--color-background` | `#121212` |
  | `--color-foreground` | `#FFFFFF` |
  | `--color-card` | `#2A154B` |
  | `--color-card-foreground` | `#FFFFFF` |
  | `--color-primary` | `#7B4DDB` |
  | `--color-primary-foreground` | `#FFFFFF` |
  | `--color-accent` | `#9C6BFF` |
  | `--color-muted-foreground` | `#C9C9CF` |
  | `--color-border` | `#2A154B` |
  | `--radius` | `0.5rem` |

  Revisit consuming `@hubinity/tailwind-preset` later, once it's actually published, and only for non-conflicting tokens (e.g. `touch`/`touch-lg` spacing for mobile tap targets).
- **Typography**: Montserrat via `@fontsource/montserrat` — SemiBold for headings/H1/H2, Light/Regular for body/labels, per `DESIGN_CHAMADOS.md`.
- **UI primitives**: `spartan/ui` (shadcn-style components on `@angular/cdk`). Chosen over `ng-primitives` because the screen inventory (data tables, combobox-with-search, multiselect, modals/bottom sheets) needs ready-made composable components, not from-scratch headless assembly. This is the first of the four Hubinity frontends to bootstrap, so this choice sets precedent for `hb-cashier-web`, `hb-catalog-web`, and `sc-totem-web` too. This slice only installs and initializes it (brain primitives + Button/Badge/Avatar) — Table/Combobox/Dialog get built out in the screen-specific slices that need them.
- **Icons**: `lucide-angular`.

## Auth shell

- `hb-support-web` is already provisioned in `platform-iam`'s `hibit` realm as a public PKCE client (`hibit-realm.json`): `clientId: hb-support-web`, `publicClient: true`, `redirectUris: ["http://localhost:4201/*"]`. Realm roles `admin`, `tecnico`, `atendente` already exist.
- Integration via `keycloak-js` (or `keycloak-angular`), `init({ onLoad: 'login-required', pkceMethod: 'S256' })`. No custom login/signup UI is built in Angular — Keycloak's own hosted login page (default theme, not customized) handles credentials. This was confirmed explicitly: a custom Keycloak theme matching Figma is deferred, out of scope for this slice.
- On successful auth, the realm role is read from the decoded token.
- `RoleGuard` redirects `/` → `/admin`, `/tecnico`, or `/atendente` based on role. A token with none of the three roles renders an "access denied" screen rather than a route.
- Keycloak `init()` failure (e.g. IAM unreachable) renders a fallback error screen instead of hanging on an infinite spinner.

## Routing & layout skeleton

- Three lazy-loaded route groups — `/admin`, `/tecnico`, `/atendente` — each behind `RoleGuard`.
- Each route group gets a placeholder layout shell only (nav chrome + an empty `<router-outlet>`), matching its Figma reference chrome:
  - **Admin**: dark sidebar nav, desktop-oriented (per the Figma "HelpDesk" admin sidebar pattern: logo/brand header, nav links, user footer).
  - **Técnico** / **Atendente**: mobile-first top app-bar.
- No real screen content in this slice — screens are built in sub-projects #2–#5.
- Environment variables via Angular's native `NG_APP_*` build-time replacement, matching the names already documented in the README: `NG_APP_SUPPORT_API_BASE_URL`, `NG_APP_KEYCLOAK_URL`, `NG_APP_KEYCLOAK_REALM`, `NG_APP_KEYCLOAK_CLIENT_ID`.

## Testing

- Angular CLI default unit-test setup, covering `RoleGuard` and the root-redirect logic.
- Playwright scaffolded with one smoke test: an unauthenticated visit redirects to Keycloak's hosted login page.
- Full cross-persona E2E coverage is sub-project #6, not this slice.

## Addendum — corrections found while writing the implementation plan

Two details in this spec were verified against real package registries/source and corrected; the implementation plan reflects the corrected versions, not the original wording above:

- **Icons**: `lucide-angular@1.0.0`'s peer dependency range is `@angular/common "13.x - 21.x"` — it does not support Angular 22 and fails to install. Use **`@ng-icons/core` + `@ng-icons/lucide`** instead (peer dep `@angular/core >=21.0.0`, confirmed compatible). Same Lucide icon set, different Angular wrapper. This is also what spartan-ng's generated component styles already assume (their CVA classes target an `ng-icon` element selector, e.g. `[&_ng-icon:not([class*='text-'])]`).
- **Env vars**: there is no native Angular `NG_APP_*` build-time replacement mechanism (verified: not present in `@angular/build`; the `define` builder option requires manually-listed keys, and the `@ngx-env/builder` community package that implements `NG_APP_*` doesn't yet support `@angular/build ^22`). Use Angular's native, fully-supported **`environment.ts` / `environment.development.ts` + `fileReplacements`** pattern instead (scaffolded via `ng generate environments`). These hold non-secret public client config (Keycloak URL/realm/client-id, API base URL) — safe to commit, since a PKCE public client has no client secret.

## Out of scope for this slice

- Any real ticket/customer/technician/service data or API calls (`hb-support-service` doesn't exist yet either — confirmed empty).
- Kanban board, CRUD screens, técnico execution flow, atendente form — sub-projects #2–#5.
- Consuming `@hubinity/tailwind-preset`.
- Customizing the Keycloak login theme.
- Self-service customer portal (no "Cliente" persona in this product).
