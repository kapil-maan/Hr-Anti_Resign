import { Router } from 'express';
import { wrap, invalid } from '../http/middleware.js';
import { id, now, clean } from '../domain.js';
import { teams } from '../domain.js';
const validTeam = t => teams.includes(t);
export function createActionsRouter({
  repository,
  aiClient
}) {
  const router = Router();
  const {
    add,
    update
  } = repository;
  router.post("/actions", wrap(async (req, res) => {
    const title = clean(req.body.title, 200),
      team = req.body.team;
    if (!validTeam(team) || !title) return invalid(res, 'Enter a team and action.');
    res.status(201).json(await add('HR Actions', {
      id: id('A'),
      created: now(),
      team,
      title,
      owner: clean(req.body.owner, 80) || 'HR team',
      status: 'Open'
    }));
  }));
  router.patch("/actions/:id", wrap(async (req, res) => {
    if (!['Open', 'In progress', 'Completed'].includes(req.body.status)) return invalid(res, 'Invalid status.');
    const result = await update('HR Actions', req.params.id, {
      status: req.body.status
    });
    if (!result) return res.status(404).json({
      error: 'Not found.'
    });
    res.json(result);
  }));
  return router;
}
