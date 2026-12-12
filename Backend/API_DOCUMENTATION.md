# API Documentation

## General information

Base URL: `http://localhost:3000`

Request bodies are JSON. For requests with a body, set `Content-Type: application/json`. All task endpoints require the JWT returned by login:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The examples below use demonstration credentials, illustrative IDs and sample timestamps. Replace IDs and tokens with actual values from your running server.

## 1. Health check

**GET /** — No authentication required.

Response — `200 OK`:

```json
{
  "message": "Task Management API is running"
}
```

## 2. Register a user

**POST /auth/register** — No authentication required.

Request:

```json
{
  "username": "demo",
  "email": "demo@example.com",
  "password": "DemoPass123"
}
```

Response — `201 Created`:

```json
{
  "message": "User registered successfully"
}
```

Validation: username and email must be nonempty strings; email must have a valid basic format; password must be a string of at least eight characters and at most 72 UTF-8 bytes. Email is trimmed and converted to lowercase. Duplicate email registration returns `409 Conflict`; invalid input returns `400 Bad Request`. Password hashes are not returned.

## 3. Log in

**POST /auth/login** — No authentication required.

Request:

```json
{
  "email": "demo@example.com",
  "password": "DemoPass123"
}
```

Response — `200 OK`:

```json
{
  "message": "Login successful",
  "token": "YOUR_JWT_TOKEN"
}
```

Missing or invalidly typed credentials return `400 Bad Request`. Incorrect email or password returns `401 Unauthorized`. The JWT is signed using HS256 and expires after one hour.

## 4. Create a task

**POST /tasks** — Bearer token required.

Request:

```json
{
  "title": "Learn Express",
  "description": "Complete the REST API assignment",
  "status": "pending",
  "priority": "high"
}
```

Response — `201 Created`:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "userId": "b3e2c6d1-1234-4abc-8def-123456789012",
  "title": "Learn Express",
  "description": "Complete the REST API assignment",
  "status": "pending",
  "priority": "high",
  "createdAt": "2026-12-12T10:00:00.000Z",
  "updatedAt": "2026-12-12T10:00:00.000Z"
}
```

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| title | String | Yes | Must not be blank |
| description | String | Yes | Must not be blank |
| status | String | No | `pending`, `in-progress`, `completed`; default `pending` |
| priority | String | No | `low`, `medium`, `high`; default `medium` |

The server generates `id`, `userId`, `createdAt` and `updatedAt`. Invalid input returns `400 Bad Request`. A missing or invalid token returns `401 Unauthorized`.

## 5. Retrieve tasks

**GET /tasks** — Bearer token required.

Returns only tasks owned by the authenticated user. Filtering is applied before sorting and pagination.

| Query parameter | Default | Allowed values |
| --- | --- | --- |
| `status` | No filter | `pending`, `in-progress`, `completed` |
| `priority` | No filter | `low`, `medium`, `high` |
| `sortBy` | No sorting | `title`, `createdAt`, `updatedAt` |
| `order` | `asc` | `asc`, `desc` |
| `page` | `1` | Positive safe integer |
| `limit` | `10` | Integer from 1 to 100 |

Examples:

```http
GET /tasks
GET /tasks?status=completed
GET /tasks?priority=high
GET /tasks?sortBy=title&order=asc
GET /tasks?sortBy=createdAt&order=desc
GET /tasks?page=2&limit=5
GET /tasks?status=pending&priority=high&sortBy=title&order=asc&page=1&limit=2
```

Example response — `200 OK` for one matching task and `limit=2`:

```json
{
  "totalTasks": 1,
  "totalPages": 1,
  "currentPage": 1,
  "limit": 2,
  "tasks": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "userId": "b3e2c6d1-1234-4abc-8def-123456789012",
      "title": "Learn Express",
      "description": "Complete the REST API assignment",
      "status": "pending",
      "priority": "high",
      "createdAt": "2026-12-12T10:00:00.000Z",
      "updatedAt": "2026-12-12T10:00:00.000Z"
    }
  ]
}
```

`totalTasks` counts all matching tasks before pagination. `totalPages` is zero when no tasks match. An out-of-range positive page returns an empty `tasks` array. Invalid query values return `400 Bad Request`.

## 6. Retrieve a specific task

**GET /tasks/:id** — Bearer token required.

Example: `GET /tasks/550e8400-e29b-41d4-a716-446655440000`.

Response — `200 OK`: the task object in the same format as the create-task response. If the task does not exist or belongs to another user, return `404 Not Found`:

```json
{
  "message": "Task not found"
}
```

## 7. Update a task

**PUT /tasks/:id** — Bearer token required.

Request:

```json
{
  "title": "Learn Express",
  "description": "REST API assignment completed",
  "status": "completed",
  "priority": "high"
}
```

Response — `200 OK`:

```json
{
  "message": "Task updated successfully",
  "task": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "userId": "b3e2c6d1-1234-4abc-8def-123456789012",
    "title": "Learn Express",
    "description": "REST API assignment completed",
    "status": "completed",
    "priority": "high",
    "createdAt": "2026-12-12T10:00:00.000Z",
    "updatedAt": "2026-12-12T10:10:00.000Z"
  }
}
```

Title and description are required for PUT requests. If status or priority is omitted, its previous value is retained. The task ID, owner and creation timestamp are not modified. Invalid input returns `400 Bad Request`; a missing or inaccessible task returns `404 Not Found` for a valid request body.

## 8. Delete a task

**DELETE /tasks/:id** — Bearer token required.

No request body is needed.

Response — `200 OK`:

```json
{
  "message": "Task deleted successfully"
}
```

A missing task or a task belonging to another user returns `404 Not Found`.

## HTTP status codes and error responses

| Code | Meaning | Example |
| --- | --- | --- |
| 200 | OK | Successful login, retrieval, update or deletion |
| 201 | Created | Registration or task creation |
| 400 | Bad Request | Invalid task data, query values or malformed JSON |
| 401 | Unauthorized | Missing, invalid or expired token; incorrect credentials |
| 404 | Not Found | Missing route, missing task or inaccessible task |
| 409 | Conflict | Duplicate email |
| 500 | Internal Server Error | Unexpected server-side exception |

Example validation error:

```json
{
  "message": "Valid title is required"
}
```

Example invalid token error:

```json
{
  "message": "Invalid or expired token"
}
```

## Testing checklist

The following are expected results, not a record of executed tests. Run them against your local server before submission.

| Test | Expected result |
| --- | --- |
| Register valid user / duplicate email / invalid email | 201 / 409 / 400 |
| Login with correct / incorrect password | 200 / 401 |
| Access tasks without token / invalid or expired token | 401 |
| Create valid task / missing title / invalid priority | 201 / 400 / 400 |
| List tasks / retrieve own task / retrieve unknown task | 200 / 200 / 404 |
| Update own task / invalid status | 200 / 400 |
| Delete own task / retrieve it again | 200 / 404 |
| Filter by status and priority | 200; only matching owned tasks |
| Sort titles ascending and descending | 200; correct ordering |
| Paginate across multiple pages | 200; correct items and totals |
| Invalid page or limit / unsupported sorting field | 400 |
| Request a nonexistent route / send malformed JSON | 404 / 400 |
| Second user lists tasks | 200; first user's tasks absent |
| Second user retrieves, updates or deletes first user's task | 404 for each valid request |

In Postman, register two distinct users and retain their respective tokens to verify ownership. Do not restart the server during the test sequence, because in-memory data will be cleared.
