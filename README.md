# hb-support-web (Frontend) - Ecossistema Hubinity

> Parte integrante do ecossistema distribuído Hubinity.
> ✅ **Status atual: Bootstrap concluído** — Angular 22 + tema dark + shell de autenticação Keycloak + esqueleto de rotas por papel já implementados. Telas reais (Kanban, CRUD, execução, criação rápida) seguem o roadmap abaixo.

---

## 💻 Visão Geral

- **O que faz:** Backoffice de suporte da HiBit com **três personas** servidas pelo mesmo SPA com layouts responsivos distintos: admin (desktop, kanban de tickets + reatribuição), técnico (mobile-first, lista "meus chamados" + execução) e atendente (compacto, criar chamado rápido).
- **Problema que resolve:** o técnico precisa de uma UI tocável no celular durante o atendimento; o admin precisa ver tudo num kanban; o atendente precisa abrir chamado em segundos. Um único codebase atende as três rotinas sem fragmentar deploy.
- **Posicionamento no Ecossistema:** consumidor único do `hb-support-service`. Não fala com nenhum outro backend.

## 🏗️ Papel na Arquitetura

- **Tipo de Componente:** Single-Page Application Angular 22, multi-persona (rotas e layouts condicionados por role).
- **Responsabilidades Principais (planejadas):**
  - Layout admin desktop: kanban de tickets agrupados por status; reatribuição drag & drop.
  - Layout técnico mobile-first: lista filtrada "meus chamados" + tela de execução com adição de itens.
  - Layout atendente compacto: form de criação rápida de chamado.
  - Login OIDC com Keycloak e roteamento dependente do role.
- **Limites e Fronteiras (Boundaries):** sem regra de distribuição automática no front (responsabilidade do backend).

## 🔗 Dependências e Comunicação (Planejadas)

### Serviços Internos da Hubinity

- **`hb-support-service`** — REST (`/api/v1/tickets`, `/api/v1/technicians/me/tickets`, `/api/v1/customers`, `/api/v1/services`).
- **`platform-iam` (Keycloak)** — realm `hibit`, client público com PKCE; redirect URI `http://localhost:4201/*` em local. Roles distintos por persona: `admin`, `tecnico`, `atendente`.
- **`@hubinity/tailwind-preset`** — tokens de design compartilhados.

### Infraestrutura e Serviços Externos

- **Vercel** — hosting (plano Free).

## 🛠️ Tecnologias e Ferramentas (Stack Prevista)

| Camada | Tecnologia | Versão |
| :--- | :--- | :--- |
| Framework | Angular | 22 |
| Estilo | Tailwind CSS | 4 |
| Preset de tokens | `@hubinity/tailwind-preset` | última publicada |
| Primitives headless | `@spartan/ui` ou `ng-primitives` | última estável |
| Ícones | `lucide-angular` | última estável |
| Fonte | Inter via `@fontsource` | — |
| Auth | adapter Keycloak (PKCE) | — |
| E2E | Playwright | última estável |
| Hosting | Vercel | Free |

## 📐 Padrões de Projeto e Arquitetura do Código (Previstos)

- **Estilo Arquitetural:** SPA standalone + signals; roteamento principal divide os três fluxos por role.
- **Padrões Relevantes:**
  - **Layout switching por role** — `RoleGuard` redireciona para `/admin`, `/tecnico` ou `/atendente` após login.
  - **Mobile-first** para a rota `/tecnico` (touch targets ampliados, scroll vertical otimizado).
  - **Reactive Forms** com validação cruzada para criação de chamado.
  - **Drag & drop acessível** no kanban admin via primitives headless.
  - Estilização **exclusivamente via Tailwind CSS 4**, consumindo o preset compartilhado.

## 🗺️ Roadmap & Posição no Board

- **Fase do PRD:** Fase 4 — Chamados (PRD seção 9).
- **Tasks no board:**
  - `4.8` — Bootstrap com 3 layouts responsivos.
  - `4.9` — Tela admin: kanban + reatribuição.
  - `4.10` — Tela técnico: lista "meus chamados" + execução.
  - `4.11` — Tela atendente: criar chamado rápido.
  - `4.12` — E2E cobrindo as 3 personas.
- **Dependências bloqueadoras:** `hb-support-service` com endpoints de ciclo de vida (Fase 4.5) e cliente Keycloak `hibit` com roles configurados.

## ⚙️ Configuração de Ambiente

Não há variáveis de ambiente em tempo de build — a configuração (URL da API, URL/realm/client do Keycloak) vive em `src/environments/environment.ts` (produção) e `src/environments/environment.development.ts` (`ng serve`), trocadas automaticamente via `fileReplacements`. Nenhum dos dois arquivos contém segredo: `hb-support-web` é um client público PKCE, sem client secret.

## 🚀 Como Executar

### Pré-requisitos

- Node.js 22 LTS
- Keycloak local rodando via `platform-infra` com usuários de teste nos 3 roles

### Execução

```bash
npm ci
npm start         # dev server em http://localhost:4201
npm run build
npm test
npx playwright test
```
