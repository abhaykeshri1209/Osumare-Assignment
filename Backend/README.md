# Task Management REST API

A basic backend API for managing personal tasks, built with Node.js and Express.js for the Osumare backend development assignment. Tasks and registered users are stored in JavaScript arrays in memory. No database is required.

## Features

- Create, retrieve, update and delete tasks.
- Validate required task fields, status and priority.
- Return appropriate HTTP status codes and JSON error messages.
- Filter tasks by status and priority, sort tasks and paginate results.
- Register users and log in using email and password.
- Hash passwords with bcryptjs and authenticate requests using JWT.
- Restrict task access to the authenticated owner.

## Technologies

Node.js, Express.js, dotenv, bcryptjs, jsonwebtoken, Node.js crypto and Nodemon (development). Postman or curl can be used to test the endpoints.

## Project structure

```text
Backend/
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── data/
│   ├── tasks.js
│   └── users.js
├── middleware/
│   ├── authenticate.js
│   ├── errorHandler.js
│   └── validateTask.js
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── app.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── API_DOCUMENTATION.md
└── REPORT.md
```

## Getting started

### 1. Prerequisites

Install Node.js (a supported LTS release) and npm. Install Postman if you prefer to test requests using a graphical interface.

### 2. Install dependencies

Open a terminal in the backend directory containing `package.json`.

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the same directory as `app.js`. Generate a random signing secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Set the following variables, replacing the placeholder with the generated secret:

```env
PORT=3000
JWT_SECRET=replace_with_generated_secret
```

Keep `.env` and `node_modules/` out of version control. Commit `.env.example` with placeholders only.

### 4. Start the server

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The API is available at `http://localhost:3000` when the port is set to 3000. Send `GET /` to check whether the server is running.

## API overview

| Method | Endpoint | Purpose | Bearer token |
| --- | --- | --- | --- |
| GET | `/` | Health check | No |
| POST | `/auth/register` | Register a user | No |
| POST | `/auth/login` | Log in and obtain a JWT | No |
| GET | `/tasks` | List the user's tasks | Yes |
| GET | `/tasks/:id` | Retrieve a task | Yes |
| POST | `/tasks` | Create a task | Yes |
| PUT | `/tasks/:id` | Update a task | Yes |
| DELETE | `/tasks/:id` | Delete a task | Yes |

## Quick test using Postman

1. Send `POST /auth/register` with a JSON body containing `username`, `email` and `password`.
2. Send `POST /auth/login` with the same email and password.
3. Copy the returned JWT. In each task request, select **Authorization > Bearer Token** and paste the token.
4. Send `POST /tasks` with a title and description. Copy the returned task ID.
5. Use `GET /tasks` and `GET /tasks/:id` to retrieve tasks. Replace `:id` with the actual ID.
6. Update the task using `PUT /tasks/:id`, then delete it using `DELETE /tasks/:id`.
7. Test filtering, sorting and pagination, for example: `GET /tasks?status=pending&sortBy=title&order=asc&page=1&limit=5`.
8. Register and log in as a second user to verify that the first user's tasks cannot be accessed.

See [API Documentation](API_DOCUMENTATION.md) for request bodies, responses and expected error cases. See [Project Report](REPORT.md) for design decisions and complexity analysis.

## Limitations

- All tasks and users are lost whenever the server restarts. Register and log in again after restarting.
- JWTs expire after one hour; accounts must still exist in memory for tokens to be accepted.
- The API is intended for a local demonstration rather than production deployment. Persistent storage, rate limiting, refresh tokens and explicit token revocation are outside the current scope.
