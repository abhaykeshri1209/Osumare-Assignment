# Project Report: Task Management REST API

**Assignment:** Osumare Backend Development Test

## 1. Introduction and objective

The objective of this project is to build a RESTful API that manages a collection of tasks using Node.js and Express.js. The API provides create, read, update and delete operations, validates incoming requests and returns suitable HTTP status codes. The design also includes the optional features of pagination, sorting, filtering, authentication and authorization.

## 2. Technology and storage choices

Node.js runs the JavaScript backend, while Express.js provides routing and middleware. JavaScript arrays hold tasks and users in memory, as required by the assignment. This avoids the need to install or configure a database. Node.js's built-in crypto module generates UUIDs. bcryptjs hashes and verifies passwords, jsonwebtoken signs and verifies JWTs, and dotenv loads local configuration. Nodemon is used during development.

## 3. Project architecture

The backend is divided into separate modules to keep the code organized and easier to maintain.

| Component | Responsibility |
| --- | --- |
| app.js | Initializes Express, configures middleware and mounts routes |
| routes/ | Maps HTTP methods and URLs to controllers |
| controllers/ | Implements task operations and authentication logic |
| middleware/ | Validates tasks, authenticates users and handles unexpected errors |
| data/ | Exports in-memory arrays for users and tasks |

Request flow:

```text
Client / Postman
       |
Express server and JSON parser
       |
Router
       |
Authentication / validation (where required)
       |
Controller <--> In-memory arrays
       |
JSON response
```

Unexpected exceptions are forwarded to the global error handler. A final 404 middleware handles unmatched routes.

## 4. Data model

Each task contains an ID, owner ID, title, description, status, priority, creation time and last update time. A registered user contains an ID, username, normalized email and password hash. Task ownership is assigned from the authenticated identity, not from user-supplied task fields.

## 5. Approach and algorithm choices

### 5.1 Create a task

The validation middleware checks the title, description and optional status and priority. The controller creates an object with a generated UUID, authenticated owner and timestamps, and appends it to the tasks array using `push()`. This is straightforward for a small in-memory application.

### 5.2 Retrieve a task by ID

The `find()` method scans the array until a matching task ID and owner ID are found. If no matching task is found, the API returns a 404 response.

### 5.3 Update a task

The controller locates a task by its ID and owner ID. After validation, it modifies the editable properties and updates the modification timestamp. The ID, owner and creation timestamp remain unchanged.

### 5.4 Delete a task

The `findIndex()` method finds the position of the requested task owned by the current user. If the index is -1, the API returns 404. Otherwise, `splice(index, 1)` removes the item. Checking the index before using `splice()` prevents accidental deletion of the last array item.

### 5.5 Filtering

The list controller traverses the original tasks array and skips tasks that belong to other users. It also skips tasks that do not match any supplied status and priority filters. Matching tasks are placed in a temporary array. When no filters are supplied, all tasks belonging to the current user are considered.

### 5.6 Sorting

The filtered array can be sorted by title, creation time or update time using JavaScript's `sort()` method and a `localeCompare()` comparator. Reversing the comparison provides descending order. Sorting the temporary array avoids changing the order of the original storage array. Allowed sorting fields are checked before accessing object properties dynamically.

### 5.7 Pagination

Pagination extracts a selected portion of the filtered and sorted results. The default page is 1 and the default limit is 10, with a maximum limit of 100.

```text
start = (page - 1) * limit
end = start + limit
pageTasks = result.slice(start, end)
totalPages = ceil(totalTasks / limit)
```

For example, page 2 with a limit of 5 starts at index 5 and returns up to five tasks. The response includes the matching task count, total pages, current page, limit and selected task objects. Filtering is performed before sorting, and pagination is performed last, so the page boundaries are calculated from the correct set of tasks.

## 6. Time and space complexity

Let `n` be the number of stored tasks, `m` the number of matching tasks after ownership and query filtering, and `k` the number of tasks returned on the selected page. Assume bounded-size task fields and constant-time individual comparisons for this analysis.

| Operation | Time complexity | Auxiliary space |
| --- | --- | --- |
| Create | O(1) amortized | O(1) |
| Retrieve by ID | O(n) worst case | O(1) |
| Update | O(n) worst case | O(1) |
| Delete | O(n) worst case | O(1) |
| Filtering | O(n) | O(m) |
| Sorting | Typically O(m log m) | Implementation-dependent |
| Pagination | O(k) | O(k) |
| List with sorting | Typically O(n + m log m + k) | O(n) for temporary result arrays; sort workspace depends on runtime |
| List without sorting | O(n + k) | O(n) worst case |

The array approach is suitable for a small assignment but linear lookups and deletions become less efficient with large collections. Pagination reduces returned data size, not the cost of scanning or sorting all matching tasks in this implementation. The above bounds omit input string lengths, HTTP serialization overhead and runtime-specific sorting details.

For authentication, if there are `u` registered users, searching by email or ID takes O(u) in the worst case. Password hashing and comparison have an additional computational cost determined by bcrypt's work factor.

## 7. Validation and error handling

The validation middleware rejects missing or blank titles and descriptions and unsupported status and priority values. The list controller validates query parameters, including page, limit and sorting options. Registration validates basic email format and password length.

The error-handling design returns JSON instead of exposing internal stack traces to clients. Invalid input returns 400, invalid credentials or tokens return 401, missing or inaccessible resources return 404, duplicate registration returns 409, and unexpected exceptions return 500.

## 8. Authentication and authorization

During registration, the email is normalized and the password is hashed using bcrypt with a cost factor of 10. The stored hash is compared against the supplied password at login. Successful login returns an HS256-signed JWT containing the user ID, with a one-hour expiry. The signing secret is supplied through an environment variable and should not be committed to the repository.

The authentication middleware verifies the token signature and expiry, checks whether the corresponding user still exists and attaches the verified user ID to the request. Authorization is enforced inside task controllers by matching the authenticated user ID against the stored owner ID. All task endpoints require authentication. Returning 404 for another user's task avoids revealing whether that task exists.

## 9. Testing approach

Postman can be used to exercise all endpoints and check status codes and response bodies. The test plan includes successful CRUD requests, invalid inputs, missing tasks, duplicate registration, invalid credentials, missing or expired tokens, and combined filtering, sorting and pagination. Two separate users should be used to confirm that task ownership is enforced for every operation.

The expected test cases are listed in `API_DOCUMENTATION.md`. Actual results should be verified on the running backend before submission; this report does not claim that tests have been independently executed.

## 10. Limitations and possible future improvements

The in-memory arrays are cleared on server restart and are not shared across multiple server processes. Linear array lookups are suitable for small datasets but do not scale well to large datasets. A future production version could use a persistent database with indexed queries, request rate limiting, secure deployment over HTTPS, automated tests and a more complete token lifecycle. Those additions are outside the basic assignment's scope.

## 11. Conclusion

The proposed design addresses the assignment using a modular Express.js API, in-memory storage and standard HTTP methods. Validation and error handling improve request handling, while pagination, sorting, filtering and owner-based access control extend the basic CRUD functionality without requiring a database. The design focuses on simplicity and maintainability for a local backend demonstration.
