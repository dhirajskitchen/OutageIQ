# OutageIQ

Telecom outage workspace built as a ServiceNow scoped app (`x_snc_outageiq`) with a React front end, using the [ServiceNow SDK](https://www.npmjs.com/package/@servicenow/sdk) (`now-sdk`).

Team Ace Workflows.

## What it does

| Screen | Purpose |
|---|---|
| NOC Command Centre | Incident queue, KPIs, outage heat map, fibre-cut simulator |
| Incident & Alarms | Correlated alarm evidence |
| Blast Radius & Impact | Affected sites on a map, customers, SLA exposure |
| AI Analysis & ETR | Incident summary and restoration estimate |
| Recovery Decision | Weighted comparison of recovery options |
| Approval & Verification | NOC Lead approval, field task, restoration checks |
| History & MTTR | Resolved outages and mean time to restore |

## Prerequisites

- Node.js 20.18 or later (developed on 24) and npm
- Git
- A ServiceNow instance where you have the `admin` role
- The `NOC Engineers`, `NOC Leads` and `Field Engineers` groups, with users who hold the matching `x_snc_outageiq.*` roles

## Setup

### 1. Get the code

This SDK project lives on the `react-app` branch. The other branches are managed by ServiceNow source control.

```bash
git clone --branch react-app https://github.com/dhirajskitchen/OutageIQ.git
cd OutageIQ
npm ci
```

`now-sdk` is installed as a project dependency, so run it with `npx`. No global install is needed.

### 2. Sign in to your instance

```bash
npx now-sdk auth --add https://<your-instance>.service-now.com --type basic --alias dev
npx now-sdk auth --use dev
npx now-sdk auth --list
```

The SDK prompts for your username and password and stores them encrypted on your machine. Never put credentials in the project.

### 3. Fetch the OAuth records

`metadata/update/oauth_entity_*.xml` hold client secrets, so they are not in git. Before installing to an instance that already has them, copy them from the instance:

```bash
npx now-sdk download ../outageiq-download --auth dev
cp ../outageiq-download/update/oauth_entity_[0-9a-f]*.xml metadata/update/
```

### 4. Build

```bash
npm run build
```

## Installing on the instance

The instance is shared, and an install overwrites records with what is in your copy. Follow all the steps.

1. **Compare first.** Download the instance into a separate folder and compare it with `metadata/`. If a teammate changed something there, bring it into the project before you continue.

   ```bash
   npx now-sdk download ../outageiq-download --auth dev
   git diff --no-index --ignore-space-at-eol metadata ../outageiq-download
   ```

2. **Install** without activating flows or loading demo data. Do not use `--reinstall`.

   ```bash
   npx now-sdk install --auth dev --skip-flow-activation --demoData false
   ```

3. **Restore the Outage list layout.** An install merges two list layouts that share a name.

   ```bash
   npx now-sdk exec --scope global --file scripts/restore-list-layout.js --auth dev
   ```

The app is then at `https://<your-instance>.service-now.com/x_snc_outageiq_home.do`. Hard refresh (Ctrl+F5) after an update.

## Demo data

```bash
# Coordinates for the three base sites (only fills empty values)
npx now-sdk exec --scope x_snc_outageiq --file scripts/set-site-coordinates.js --auth dev

# Three open cases at different stages
npx now-sdk exec --scope x_snc_outageiq --file scripts/seed-demo-data.js --auth dev
```

The seed script creates its own network, customers, contracts, alarms and recovery options for its three cases, and can be run again to recreate any that were resolved. All its data is fictitious.

**Simulate Fibre Cut** uses the base Chennai network (`AGG-CHN-07`, `FIB-CHN-07A` and three eNodeBs). That base data lives on the team instance and no script here creates it.

## Project layout

```text
src/client/    React 19 + TypeScript UI (screens/, tabs/, api.ts, SiteMap.tsx)
src/server/    OutageApiService.js, the backend for the UI
src/fluent/    SDK definitions: REST API, business rule, UI page, menu
metadata/      Tables, services, roles, ACLs and flows exported from the instance
scripts/       One-off instance scripts
```

The browser calls a Scripted REST API (`/api/x_snc_outageiq/workspace`). `OutageApiService` checks the user's role and calls the team's services for impact, SLA, priority, ETR and scoring. The UI only displays the results.

## Things that will catch you out

- **Scripts that write app data need `--scope x_snc_outageiq`.** Global scope cannot write these tables.
- **Journal fields** (work notes, approval history) must be assigned directly (`gr.work_notes = text`). `setValue()` silently drops the entry.
- **Fluent files** (`*.now.ts`) cannot contain helper functions or type annotations.
- **Stylesheets from `node_modules`** are not bundled correctly on Windows, which is why `src/client/leaflet.css` is a local copy.
- **Map tiles** come from OpenStreetMap, so the browser needs internet access to it.
- The approval flow "OutageIQ - Approval Gated Recovery" is a draft. The UI works without it.
