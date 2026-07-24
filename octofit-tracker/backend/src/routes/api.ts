import { Router } from 'express';
import type { Model } from 'mongoose';
import { Activity } from '../models/Activity.js';
import { Leaderboard } from '../models/Leaderboard.js';
import { Team } from '../models/Team.js';
import { User } from '../models/User.js';
import { Workout } from '../models/Workout.js';

function createResourceRouter(model: Model<any>, populatePaths: string[] = []) {
  const router = Router();

  router.get('/', async (_request, response) => {
    try {
      let query = model.find();
      for (const path of populatePaths) {
        query = query.populate(path);
      }
      response.json(await query.lean());
    } catch (error) {
      response.status(500).json({ error: 'Unable to fetch resource', details: error });
    }
  });

  router.post('/', async (request, response) => {
    try {
      const document = await model.create(request.body);
      response.status(201).json(document);
    } catch (error) {
      response.status(400).json({ error: 'Unable to create resource', details: error });
    }
  });

  return router;
}

export const usersRouter = createResourceRouter(User);
export const teamsRouter = createResourceRouter(Team, ['members']);
export const activitiesRouter = createResourceRouter(Activity, ['user']);
export const leaderboardRouter = createResourceRouter(Leaderboard, ['user', 'team']);
export const workoutsRouter = createResourceRouter(Workout);
