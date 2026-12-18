import { Router } from 'express';
import { wrap, invalid } from '../http/middleware.js';
import { id, now, clean, insights } from '../domain.js';
import { teams } from '../domain.js';
const validTeam = t => teams.includes(t);
export function createFeedbackRouter({
  repository,
  aiClient
}) {
  const router = Router();
  const {
    read,
    add
  } = repository;
  const {
    ai
  } = aiClient;
  router.post("/feedback", wrap(async (req, res) => {
    const {
      team
    } = req.body;
    const fields = ['satisfaction', 'workload', 'growth'];
    if (!validTeam(team) || fields.some(k => !Number.isInteger(req.body[k]) || req.body[k] < 1 || req.body[k] > 5)) return invalid(res, 'Select a team and ratings from 1–5.');
    await add('Feedback', {
      id: id('F'),
      created: now().slice(0, 10),
      team,
      ...Object.fromEntries(fields.map(k => [k, req.body[k]])),
      comment: clean(req.body.comment, 600)
    });
    res.status(201).json({
      message: 'Anonymous check-in saved.'
    });
  }));
  router.get("/insight/:team", wrap(async (req, res) => {
    const t = req.params.team;
    if (!validTeam(t)) return invalid(res, 'Invalid team.');
    const all = await read('Feedback');
    const summary = insights(all).find(v => v.team === t);
    if (summary.hidden) return res.status(403).json({
      error: 'At least five responses are needed.'
    });
    // Only group-level statistics go to external AI for sentiment analysis.
    const fallback = summary.concerns.join(', ') || 'No elevated concern';
    let answer = null;
    try {
      answer = await ai('Explain team-level workplace metrics from fictional data in 2–3 sentences. Note uncertainty and suggest one supportive action. No individual predictions, identities, or invented facts.', JSON.stringify(summary));
    } catch {}
    res.json({
      answer: answer || fallback + '. ' + summary.action,
      source: answer ? 'Groq' : 'Rule-based aggregate'
    });
  }));
  return router;
}
