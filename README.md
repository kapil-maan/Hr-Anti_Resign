# HR Anti-Resign (v0.2.0)

**Identify problems before they become resignations.** A local-first, fictional-data MVP with a React/Vite/Tailwind frontend, Express API, optional Google Sheets and Groq integrations, and a synthetic demo fallback.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the feature-based frontend, reusable modules, injected route dependencies, repository adapters and extension guide.

## Run locally

Prerequisites: Node.js 20+, npm. In this repository:

    npm install
    Copy-Item .env.example .env
    npm run dev

Open http://127.0.0.1:5173 . The role switch is for demonstration only. With no keys, the app uses synthetic records and deterministic policy/insight/classification fallbacks. The first mutation creates the local data file, which is ignored by Git. The demo seed is not a real company dataset.

Alternative: npm run build followed by npm start serves the built frontend and API at http://127.0.0.1:3001 .

## Enable Google Sheets (fictional data only)

1. Create a fresh Google spreadsheet for this test.
2. In Google Cloud, enable the Sheets API and create a service account. Create a key using your organization's approved process. Share the test spreadsheet with the service account as an editor.
3. Set GOOGLE_SHEET_ID (spreadsheet ID, not a URL), GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY in the backend .env file. Use the private key value from the service account JSON with newline escapes; never commit it.
4. Run node server/seed-sheets.js to create required tabs and populate any empty ones with fictional records. Do not use an existing employee spreadsheet.
5. Restart the API. The workspace header should display Google Sheets. Verify writes directly in the relevant sheet tabs.

Live tabs: Employees, Grievances, Feedback, Opportunities, HR Actions. Sentiment and skill combinations are derived on demand instead of duplicated in storage.

## Enable Groq

Create a Groq key in your own account. Set GROQ_API_KEY and GROQ_MODEL to an available chat model in .env, then restart. AI is used for sample policy Q&A, grievance categorization and optional aggregate explanations. If the Groq request fails, the app falls back to deterministic results. The UI labels policy answers and explanations with their actual source. Never put API keys in VITE_ variables or frontend code.

## Demo walkthrough

1. HR overview: review the seeded Engineering team concern and plotted survey results.
2. Employee role: ask about annual leave; raise an anonymous synthetic grievance and save its reference.
3. Submit a voluntary pulse check; use My skills to edit a fictional career profile.
4. HR role: update a grievance status, view aggregate team insights, review internal opportunity skill matches, and create a support action.
5. Return to the employee role and track the grievance by its reference.
6. In Sheets mode, confirm the changes in the appropriate spreadsheet.

## Verification

    npm test
    npm run build

Domain and privacy tests are independent of third-party packages. Run both the build and manual demo sequence after dependencies are installed. This delivery environment could not download npm dependencies (offline cache also lacked packages), so the full browser build and real integrations were not run here. No package-lock.json could be generated; create and commit it after a successful npm install.

## Scope and security

- Local demo only. The role switch is NOT authentication or authorization. Do not publish, expose to an untrusted network, or use real employee records until production authentication, RBAC, abuse prevention, data-retention controls, auditing and a privacy assessment are implemented.
- Team-level insights require at least five responses. Comments are summarized as recurring categories; no identities or raw feedback comments are shown in the analytics dashboard.
- No monitoring of private communication, individual attrition score, automated job decision or inferred resignation intent. Matching is a human-reviewed skill overlap, not an employment ranking.
- Fictional profile selection is intentionally unrestricted in this demo.
- Vercel hosting is a future adaptation of the Express API; the supplied configuration targets local use.
- Seeded team averages are illustrative snapshots, not longitudinal attendance tracking.
- Google Sheets and Groq need credentials and connectivity. No credentials are bundled.

## Version control

The repository has a main branch and incremental feature/fix/documentation commits. A Git bundle is provided with the handoff so the complete history can be restored without any remote:

    git clone HR-Anti-Resign-v0.2.0.bundle hr-anti-resign
    cd hr-anti-resign
    git log --oneline --all

A source ZIP is also provided for convenience; use the bundle for Git history.

