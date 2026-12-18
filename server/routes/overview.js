import { Router } from 'express';
import { wrap } from '../http/middleware.js';
import { teams, insights, matches } from '../domain.js';
export function createOverviewRouter({
  repository,
  aiClient
}) {
  const router = Router();
  const {
    read,
    sheetMode
  } = repository;
  const {
    aiConfigured
  } = aiClient;
  router.get("/overview", wrap(async (req, res) => {
    const [employees, grievances, feedback, opportunities, actions] = await Promise.all(['Employees', 'Grievances', 'Feedback', 'Opportunities', 'HR Actions'].map(read));
    const values = insights(feedback);
    const eligible = values.filter(t => !t.hidden);
    const safeGrievances = grievances.map(({
      contact,
      ...g
    }) => ({
      ...g,
      identified: Boolean(contact)
    }));
    res.json({
      employees: employees.map(({
        hours,
        ...e
      }) => e),
      grievances: safeGrievances,
      opportunities,
      actions,
      insights: values,
      matches: matches(employees, opportunities),
      workforce: teams.map(team => {
        const group = employees.filter(e => e.team === team);
        return {
          team,
          count: group.length,
          avgHours: group.length >= 5 ? +(group.reduce((a, e) => a + Number(e.hours || 0), 0) / group.length).toFixed(1) : null
        };
      }),
      satisfaction: eligible.length ? +(eligible.reduce((s, t) => s + t.satisfaction * t.count, 0) / eligible.reduce((s, t) => s + t.count, 0)).toFixed(1) : null,
      mode: sheetMode ? 'Google Sheets' : 'Local demo',
      ai: aiConfigured ? 'Groq' : 'Policy lookup / rules'
    });
  }));
  return router;
}
