# Workout Tracker (Full Stack)

Simple workout tracking app with CRUD operations.

## Tech Stack

- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express
- Database: MongoDB with Mongoose

## Folder Structure

/workout-tracker
  /frontend
    index.html
    styles.css
    script.js
  /backend
    server.js
    /models
      Workout.js
    /routes
      workoutRoutes.js

## API Endpoints

- `POST /api/workouts` - Create workout
- `GET /api/workouts` - Get all workouts
- `PUT /api/workouts/:id` - Update workout
- `DELETE /api/workouts/:id` - Delete workout

## Setup

1. Open terminal and go to backend:
   - `cd workout-tracker/backend`
2. Install dependencies:
   - `npm install`
3. Create `.env` from `.env.example` and set values:
   - `PORT=5000`
   - `MONGO_URI=mongodb://127.0.0.1:27017/workout_tracker`
4. Start backend:
   - `npm run dev`
5. Open browser:
   - `http://localhost:5000`

The Express server serves frontend files from the `frontend` folder.
