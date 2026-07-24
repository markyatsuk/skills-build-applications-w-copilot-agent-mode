import mongoose from 'mongoose';
import { Activity } from '../models/Activity.js';
import { Leaderboard } from '../models/Leaderboard.js';
import { Team } from '../models/Team.js';
import { User } from '../models/User.js';
import { Workout } from '../models/Workout.js';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data.
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    await Promise.all([
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Team.deleteMany({}),
      User.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const [maya, jordan, priya, alex] = await User.create([
      { name: 'Maya Chen', email: 'maya.chen@example.com', role: 'athlete', avatar: 'MC' },
      { name: 'Jordan Brooks', email: 'jordan.brooks@example.com', role: 'athlete', avatar: 'JB' },
      { name: 'Priya Nair', email: 'priya.nair@example.com', role: 'coach', avatar: 'PN' },
      { name: 'Alex Rivera', email: 'alex.rivera@example.com', role: 'athlete', avatar: 'AR' },
    ]);

    const [trailblazers, northStars] = await Team.create([
      {
        name: 'Trailblazers',
        description: 'A steady team focused on building endurance together.',
        members: [maya._id, jordan._id, priya._id],
      },
      {
        name: 'North Stars',
        description: 'A strength-first team turning consistency into progress.',
        members: [alex._id],
      },
    ]);

    await Activity.create([
      {
        user: maya._id,
        type: 'running',
        durationMinutes: 42,
        calories: 385,
        distanceKilometers: 6.4,
        completedAt: new Date('2026-07-21T07:30:00Z'),
      },
      {
        user: jordan._id,
        type: 'cycling',
        durationMinutes: 55,
        calories: 510,
        distanceKilometers: 18.2,
        completedAt: new Date('2026-07-22T17:45:00Z'),
      },
      {
        user: alex._id,
        type: 'strength',
        durationMinutes: 38,
        calories: 260,
        completedAt: new Date('2026-07-23T18:15:00Z'),
      },
    ]);

    await Leaderboard.create([
      { user: maya._id, team: trailblazers._id, points: 1280, rank: 1, streakDays: 12 },
      { user: jordan._id, team: trailblazers._id, points: 1045, rank: 2, streakDays: 8 },
      { user: alex._id, team: northStars._id, points: 890, rank: 3, streakDays: 6 },
    ]);

    await Workout.create([
      {
        title: 'Foundation Full Body',
        description: 'A balanced session for building strength with controlled movement.',
        difficulty: 'beginner',
        durationMinutes: 30,
        targetMuscles: ['legs', 'core', 'shoulders'],
        exercises: [
          { name: 'Bodyweight Squat', sets: 3, reps: 12 },
          { name: 'Incline Push-up', sets: 3, reps: 10 },
          { name: 'Dead Bug', sets: 3, reps: 10 },
        ],
      },
      {
        title: 'Tempo Runner',
        description: 'A focused interval workout to improve pace and running economy.',
        difficulty: 'intermediate',
        durationMinutes: 45,
        targetMuscles: ['legs', 'glutes', 'core'],
        exercises: [
          { name: 'Easy Warm-up', sets: 1, reps: 10 },
          { name: 'Tempo Intervals', sets: 4, reps: 4 },
          { name: 'Walking Cool-down', sets: 1, reps: 10 },
        ],
      },
    ]);

    console.log('Seeded users, teams, activities, leaderboard, and workouts');
    console.log('Database seeding complete');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
