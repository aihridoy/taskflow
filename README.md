# Taskflow

A REST API for managing users, built with Express 5, TypeScript, Drizzle ORM, PostgreSQL, and Zod.

This is a learning project. It currently has one complete module, `user`, and is still in progress.

## Tech stack

| Tool                                    | Used for                                |
| --------------------------------------- | --------------------------------------- |
| [Bun](https://bun.sh)                   | Installing packages and running scripts |
| Node.js + [tsx](https://tsx.is)         | Running the development server          |
| [Express 5](https://expressjs.com)      | HTTP server and routing                 |
| TypeScript                              | Type safety, in strict mode             |
| PostgreSQL + `pg`                       | Database and driver                     |
| [Drizzle ORM](https://orm.drizzle.team) | Queries, schema, and migrations         |
| [Zod](https://zod.dev)                  | Request validation                      |
| [Biome](https://biomejs.dev)            | Formatting and linting                  |

## Getting started

You need Bun, Node.js, and a running PostgreSQL server.

1. Clone the project and install the packages:

   ```bash
   git clone https://github.com/aihridoy/taskflow.git
   cd taskflow
   bun install
   ```

2. Create the database:

   ```bash
   createdb taskflow
   ```

3. Create your `.env` file, then put your own PostgreSQL user and password in it:

   ```bash
   cp .env.example .env
   ```

4. Create the tables and start the server:

   ```bash
   bun run db:migrate
   bun run dev
   ```

The server runs at <http://localhost:9000>.

### Environment variables

| Name           | Required | Description                    |
| -------------- | -------- | ------------------------------ |
| `DATABASE_URL` | Yes      | PostgreSQL connection string   |
| `PORT`         | No       | Server port, `9000` by default |

## API

| Method   | URL              | Description                  | Success | Errors   |
| -------- | ---------------- | ---------------------------- | ------- | -------- |
| `GET`    | `/api/users`     | Get all users                | 200     |          |
| `GET`    | `/api/users/:id` | Get one user                 | 200     | 404      |
| `POST`   | `/api/users`     | Create a user                | 201     | 400, 409 |
| `PATCH`  | `/api/users/:id` | Update some fields of a user | 200     | 404, 409 |
| `DELETE` | `/api/users/:id` | Delete a user                | 200     | 404      |

### Example

```http
POST /api/users
Content-Type: application/json

{
  "name": "Nadia",
  "age": 22,
  "email": "nadia@example.com"
}
```

Success, `201`:

```json
{
	"success": true,
	"message": "User created successfully",
	"data": {
		"id": 1,
		"name": "Nadia",
		"age": 22,
		"email": "nadia@example.com",
		"phone": null
	}
}
```

Invalid data, `400`:

```json
{
	"success": false,
	"message": "age must be a whole number, 0 or more",
	"error": {
		"formErrors": [],
		"fieldErrors": {
			"age": ["age must be a whole number, 0 or more"]
		}
	}
}
```

### User fields

| Field   | Type    | Rules                                                       |
| ------- | ------- | ----------------------------------------------------------- |
| `id`    | integer | Created by the database                                     |
| `name`  | string  | Required, 1-255 characters                                  |
| `age`   | integer | Required, 0 or more                                         |
| `email` | string  | Required, unique, saved in lowercase when a user is created |
| `phone` | string  | Optional, unique, 1-20 characters                           |

## Architecture

Each request goes through separate layers, and each layer has one job:

```txt
Route -> Controller -> Service -> Repository -> PostgreSQL
```

| Layer      | Job                                                         |
| ---------- | ----------------------------------------------------------- |
| Route      | Matches the URL and method to a controller                  |
| Controller | Validates the request and sends the response                |
| Service    | Applies the rules, such as "an email can be used only once" |
| Repository | Runs the database queries                                   |

## Project structure

```txt
.
├── drizzle/                  Generated SQL migrations
├── drizzle.config.ts         Drizzle Kit settings
└── src/
    ├── server.ts             Starts the server
    ├── app.ts                Express app, middleware, and routes
    ├── config/env.ts         Reads and checks environment variables
    ├── db/
    │   ├── index.ts          Database connection
    │   └── schema/users.ts   Users table and its types
    ├── modules/user/
    │   ├── user.route.ts
    │   ├── user.controller.ts
    │   ├── user.service.ts
    │   ├── user.repository.ts
    │   └── user.validation.ts
    ├── index.ts              Drizzle practice script, not part of the API
    └── playground/           Async practice files, not part of the API
```

> `src/index.ts` updates and deletes rows in your database when you run it. You do not need it to use the API.

## Scripts

| Command               | Description                                         |
| --------------------- | --------------------------------------------------- |
| `bun run dev`         | Start the server and restart it when a file changes |
| `bun run db:generate` | Create a migration from schema changes              |
| `bun run db:migrate`  | Run the migrations on the database                  |
| `bun run db:studio`   | View and edit the data in the browser               |
| `bun run check`       | Check formatting and lint rules                     |
| `bun run check:write` | Check, and fix what can be fixed safely             |
| `bun run lint`        | Check lint rules only                               |
| `bun run format`      | Format the files                                    |

## Not done yet

- Validation for the `PATCH` body and the `:id` in the URL. Invalid values there return a 500 error.
- A clear error when a phone number is already used. It also returns a 500 error.
- Automated tests.

## Credits

Built while following Apollo Level 2 (Batch 8), starting from the [L2B8 Taskflow starter](https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-starter).
