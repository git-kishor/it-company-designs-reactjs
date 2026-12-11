# Code Ka Kida — Backend API

Express + MySQL REST API that stores submissions from both contact forms on the website:

| Form | `type` | Fields |
| --- | --- | --- |
| Request a Project Quote | `quote` | name, email, company, need, brief |
| Book a Discovery Call | `call` | name, email, slot |

## Requirements

- Node.js 20+
- MySQL 8.x
- Database `code_ka_kida` (already created, or use `npm run db:create`)

## Setup

```bash
cd backend
npm install
```

Create your environment file and fill in the MySQL credentials:

```powershell
Copy-Item .env.example .env
```

```dotenv
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your-mysql-password
DB_NAME=code_ka_kida
```

Generate an admin key for the protected read endpoints:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Put it in `.env` as `ADMIN_API_KEY=...`. Leave it empty to disable the admin routes.

### Create the database (only if it does not exist)

```bash
npm run db:create
```

### Run the migration

```bash
npm run migrate      # applies pending SQL migrations
npm run migrate:status
```

### Start the API

```bash
npm run dev          # watch mode on http://localhost:4000
npm start            # production
```

Health check: `GET http://localhost:4000/api/health`

## API

### `POST /api/contacts` (public)

Creates a contact submission. Rate limited by IP (`RATE_LIMIT_MAX` per `RATE_LIMIT_WINDOW_MS`).

Quote request:

```json
{
  "type": "quote",
  "name": "Rohan Deshmukh",
  "email": "rohan@vastracraft.in",
  "company": "VastraCraft Retail Pvt. Ltd.",
  "need": "Custom e-Commerce Platform",
  "brief": "We need a headless storefront with ERP sync and GST invoicing."
}
```

Discovery call:

```json
{
  "type": "call",
  "name": "Ananya Iyer",
  "email": "ananya@nirmaansupply.in",
  "slot": "Thu, 3:30 PM IST"
}
```

Success — `201 Created`:

```json
{
  "success": true,
  "data": {
    "id": 1,
    "type": "quote",
    "status": "new",
    "createdAt": "2026-12-10T10:24:31.000Z"
  }
}
```

Validation error — `400 Bad Request`:

```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "details": [
      { "field": "email", "message": "Enter a valid email address" }
    ]
  }
}
```

Limits: name 2–120 chars, email ≤ 254 chars, company ≤ 160, need ≤ 120, brief 10–5000, slot ≤ 80.

### `GET /api/contacts` (admin)

Requires header `x-api-key: <ADMIN_API_KEY>`.

Query parameters: `page` (default 1), `limit` (default 20, max 100), `type` (`quote|call`), `status` (`new|contacted|qualified|archived`), `search` (matches name, email, company).

```bash
curl -H "x-api-key: $ADMIN_API_KEY" \
  "http://localhost:4000/api/contacts?type=quote&page=1&limit=20"
```

### `GET /api/contacts/:id` (admin)

Returns the full submission.

### `PATCH /api/contacts/:id/status` (admin)

```json
{ "status": "contacted" }
```

## Database

Migration `migrations/001_create_contact_submissions.sql` creates:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | BIGINT UNSIGNED | primary key |
| `type` | ENUM('quote','call') | form type |
| `full_name` | VARCHAR(120) | required |
| `email` | VARCHAR(254) | required, indexed |
| `company` | VARCHAR(160) | quote only |
| `service_interest` | VARCHAR(120) | quote only |
| `project_brief` | TEXT | quote only |
| `call_slot` | VARCHAR(80) | call only |
| `status` | ENUM('new','contacted','qualified','archived') | defaults to `new` |
| `source` | VARCHAR(40) | defaults to `website` |
| `created_at` / `updated_at` | TIMESTAMP | managed by MySQL |

Migrations are plain SQL files applied in filename order by `scripts/migrate.js`, with a `schema_migrations` table tracking checksums.

## Project layout

```
backend/
  migrations/           SQL migrations
  scripts/              database + migration CLIs
  src/
    config/             env + mysql2 pool
    controllers/        HTTP handlers
    middleware/         validation, auth, rate limit, errors
    routes/             /api routes
    services/           SQL queries
    validators/         zod schemas
    utils/
    app.js
    server.js
```

## Security

- Parameterised SQL through `mysql2` prepared statements.
- Zod validation and length limits on every field.
- Helmet security headers + explicit CORS allowlist.
- IP rate limiting on the public form endpoint.
- Admin read/update routes protected by a timing-safe `x-api-key` comparison; disabled entirely if no key is configured.
- JSON body capped at 100 KB.
