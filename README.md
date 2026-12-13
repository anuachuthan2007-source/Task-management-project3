# Task Management System

A REST API built with Node.js, Express.js, MongoDB and Mongoose. It supports creating, viewing, updating, deleting, searching and filtering tasks.

## Features
- Express server and MongoDB connection using Mongoose
- Create, retrieve, update and delete tasks
- Filter by status and priority
- Search tasks by title
- Sort by latest, oldest or due date
- Task summary counts
- Input validation and JSON error responses
- Environment variables for database credentials

## Tech stack
Node.js, Express.js, MongoDB Atlas, Mongoose, dotenv, Postman.

## Project structure
```text
task-management-system/
├── config/db.js
├── models/taskModel.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── middleware/errorMiddleware.js
├── server.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── postman_collection.json
```

## Run locally
1. Install Node.js.
2. Extract this ZIP and open the project folder in a terminal.
3. Run `npm install`.
4. Create a file named `.env` by copying `.env.example`.
5. Create a MongoDB Atlas database and put its connection string in `MONGO_URI` in `.env`.
6. Run `npm run dev` (or `npm start`).
7. Open `http://localhost:5000/`. A JSON status message should appear.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks?status=Pending` | Filter by status |
| GET | `/api/tasks?priority=High` | Filter by priority |
| GET | `/api/tasks?search=assignment` | Search title |
| GET | `/api/tasks?sort=latest` | Sort tasks |
| GET | `/api/tasks/stats` | Task summary |

## Sample POST body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

## Deploy
Deploy the repository to Render or Railway as a Node.js web service. Set the start command to `npm start` and add `MONGO_URI` as a private environment variable in the hosting dashboard. Do not upload `.env` or expose database credentials. After deployment, use the generated service URL as the Live API URL.

## Postman testing
Import `postman_collection.json` into Postman. Set `baseUrl` to `http://localhost:5000` for local testing, or to your deployed service URL after deployment.

## AI usage note
AI assistance was used to help draft and debug the project structure and code. Review and understand the implementation before submission.
