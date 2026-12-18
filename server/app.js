import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'node:url';
import * as repository from './store.js';
import * as aiClient from './integrations/groq.js';
import { notFound, handleError } from './http/middleware.js';
import { createOverviewRouter } from './routes/overview.js';
import { createAssistantRouter } from './routes/assistant.js';
import { createGrievancesRouter } from './routes/grievances.js';
import { createFeedbackRouter } from './routes/feedback.js';
import { createEmployeesRouter } from './routes/employees.js';
import { createActionsRouter } from './routes/actions.js';
export function createApp(dependencies = {
  repository,
  aiClient
}) {
  const app = express();
  app.use(express.json({
    limit: '20kb'
  }));
  app.use('/api', createOverviewRouter(dependencies));
  app.use('/api', createAssistantRouter(dependencies));
  app.use('/api', createGrievancesRouter(dependencies));
  app.use('/api', createFeedbackRouter(dependencies));
  app.use('/api', createEmployeesRouter(dependencies));
  app.use('/api', createActionsRouter(dependencies));
  app.use('/api', notFound);
  app.use(handleError);
  const dist = fileURLToPath(new URL('../dist', import.meta.url));
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(dist + '/index.html'));
  return app;
}
