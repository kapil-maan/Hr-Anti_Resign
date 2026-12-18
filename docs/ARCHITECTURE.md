# Architecture (v0.2.0)

The MVP is a modular React/Express application with a small repository interface. It is deliberately not a microservice system or a production HRIS.

## Source layout

    src/
      main.jsx                 React mount only
      App.jsx                  Role-specific page composition
      api/
        client.js              Shared JSON transport / error handling
        hrApi.js               Named HR operations and endpoint paths
      components/
        layout/                Sidebar, top bar, workspace shell
        Heading.jsx
        Pill.jsx
        MetricCard.jsx
        TeamSelect.jsx
        RatingScale.jsx
        PulseChart.jsx
      config/navigation.js     Role menu definitions
      hooks/useWorkspace.js    Dashboard loading, mutations and notices
      features/
        dashboard/             HR overview
        employees/             Directory and editable demo profile
        assistant/             Policy Q&A
        grievances/            Case table, case management and submission
        feedback/              Anonymous pulse check
        retention/             Aggregate group insights
        talent/                Internal opportunities
        actions/               Human-reviewed actions
        employee/              Employee home
      styles.css               Shared UI design rules
    server/
      index.js                 Listening / startup only
      app.js                   Express composition, dependency injection
      routes/                  Six feature-specific routers
      http/middleware.js       Shared HTTP error and validation helpers
      integrations/groq.js     Groq implementation
      store.js                 Repository selection from environment
      repositories/
        localRepository.js     Synthetic JSON persistence
        sheetsRepository.js    Google Sheets persistence
        writeQueue.js          Shared serialized write helper
      domain.js                Pure rules for insights, policy lookup, matching
      data.js                  Table schemas and synthetic fixtures
      policies.md              Sample policy knowledge base
      *.test.js                Domain, privacy, repository and API tests

## Dependency direction

    Feature modules -> shared components + hrApi -> client
    App -> useWorkspace + layout + features

    Express startup -> createApp -> routes -> injected repository / Groq
                                           -> pure domain functions

Both storage adapters implement read(table), add(table, record), update(table, id, patch).
Routes do not know whether a Google Sheet or a local JSON file is in use.

The application factory accepts a repository and an AI client for integration testing. No frontend component directly calls Groq or Google Sheets, and no API keys belong in the browser.

## Add or extend a feature

1. Add its page and related private UI to src/features/<feature>/.
2. Extract shared UI to src/components/ when it is genuinely reused.
3. Add a named operation to src/api/hrApi.js instead of scattering URL strings.
4. Add the feature router or route handler in server/routes/.
5. Keep rules pure in server/domain.js; access storage through the repository interface.
6. Add a test at the applicable interface and update the docs.

## Validation

- npm test runs domain, privacy, local storage and mocked Google Sheets tests without external API keys.
- npm run test:api runs the Express HTTP integration test after dependencies are installed.
- npm run build compiles the React app.
- The demo role switch is not authentication; use synthetic data only.
