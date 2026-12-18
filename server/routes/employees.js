import { Router } from 'express';
import { wrap, invalid } from '../http/middleware.js';
import { clean } from '../domain.js';
export function createEmployeesRouter({
  repository,
  aiClient
}) {
  const router = Router();
  const {
    update
  } = repository;
  router.patch("/employees/:id", wrap(async (req, res) => {
    const skills = clean(req.body.skills, 300),
      interests = clean(req.body.interests, 300);
    if (!skills || !interests) return invalid(res, 'Enter skills and career interests.');
    const result = await update('Employees', req.params.id, {
      skills,
      interests
    });
    if (!result) return res.status(404).json({
      error: 'Profile not found.'
    });
    res.json({
      id: result.id,
      skills: result.skills,
      interests: result.interests
    });
  }));
  return router;
}
