# Code Ka Kida

Code Ka Kida is a full-stack studio website for a software services and product company that builds custom e-commerce platforms, bespoke CRMs, and ready-to-deploy SaaS products. The website design was generated with **Google Stitch**, then implemented as a React app, backed by an Express + MySQL REST API that captures leads from the contact page.

## Features

- **Marketing website (3 pages)**
  - **Home (`/`)** — hero with interactive product preview (KidaCommerce / KidaCRM), services, product highlights, client outcomes, and CTA.
  - **About (`/about`)** — studio story, engineering principles, leadership, core stack, and CTA.
  - **Contact (`/contact`)** — two lead-capture flows with a mode switcher and deep link support (`/contact?mode=call`).
- **Two contact forms, one API**
  - **Request a Project Quote** — name, work email, company, service interest, project brief.
  - **Book a Discovery Call** — preferred slot, name, calendar email.
- **Lead capture backend**
  - Stores submissions in MySQL (`contact_submissions`) with type, status, timestamps, and source.
  - Zod validation with field-level error responses.
  - Public submission endpoint with IP rate limiting.
  - Admin endpoints (API-key protected) to list submissions, view a submission, and update lead status.
  - Health check endpoint for uptime/DB monitoring.
- **Database migrations**
  - Plain SQL migrations with checksum tracking (`schema_migrations`) via `npm run migrate`.
- **Production-ready frontend UX**
  - Responsive layout, accessible labels/alerts, loading and error states, success confirmation, form reset on submit.
  - Motion limited to opacity/transform and respects `prefers-reduced-motion`.

## Technologies and Tools Used

### Frontend
| Category | Technology |
| --- | --- |
| Framework | React 18 |
| Build tool | Vite 6 |
| Routing | React Router 6 |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Fonts / Icons | Google Fonts (Fraunces, Geologica, Azeret Mono), Material Symbols Outlined |
| Language | JavaScript (ES modules, JSX) |

### Backend
| Category | Technology |
| --- | --- |
| Runtime | Node.js 20+ |
| Framework | Express 4 |
| Database | MySQL 8.x (`mysql2` driver) |
| Validation | Zod |
| Security / ops | Helmet, CORS, express-rate-limit, Morgan, dotenv |
| Migrations | Custom SQL migration runner (Node.js) |

### Tools
- npm
- Git
- MySQL Server / MySQL client

## Project Structure

```text
code-ka-kida/
├── frontend/                 # React + Vite website
│   ├── public/               # Static assets (favicon, images, robots.txt)
│   ├── src/
│   │   ├── components/       # Header, Footer, CTA, UI primitives
│   │   ├── hooks/            # Page title hook
│   │   ├── lib/api.js        # Contact API client (uses VITE_API_URL)
│   │   ├── pages/            # Home, About, Contact, NotFound
│   │   ├── App.jsx           # Routes/layout
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/                  # Express + MySQL API
│   ├── migrations/           # SQL migrations
│   │   └── 001_create_contact_submissions.sql
│   ├── scripts/              # create-database / migrate / migrate:status
│   ├── src/
│   │   ├── config/           # env + MySQL pool
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # auth, validation, rate limit, errors
│   │   ├── routes/           # /api routes
│   │   ├── services/         # SQL queries
│   │   ├── validators/       # Zod schemas
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── design/                   # Design reference (Stitch export + design system)
└── README.md
```

## Setup Guide

### Prerequisites

- **Node.js** 20 or newer (includes npm)
- **MySQL** 8.x running locally or on a server
- A MySQL database named `code_ka_kida` (or create it with the provided script)

Check versions:

```bash
node -v
npm -v
mysql --version
```

### 1. Get the project

```bash
git clone <your-repo-url>
cd code-ka-kida
```

### 2. Set up the database

Create the database if it does not exist (optional helper):

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS code_ka_kida CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;"
```

### 3. Configure and run the backend

```bash
cd backend
npm install
```

Create the environment file:

```powershell
# Windows (PowerShell)
Copy-Item .env.example .env
```

```bash
# macOS / Linux
cp .env.example .env
```

Edit `backend/.env` with your real values:

```dotenv
NODE_ENV=development
PORT=4000
TRUST_PROXY=false

# Allowed frontend origins (comma-separated)
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173

# MySQL
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your-mysql-password
DB_NAME=code_ka_kida
DB_CONNECTION_LIMIT=10
DB_SSL=false

# Admin key for GET/PATCH /api/contacts (keep private)
ADMIN_API_KEY=replace-with-a-long-random-secret

# Rate limit for public form submissions
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=10
```

Generate a secure admin key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Run the migration (creates `contact_submissions` and `schema_migrations`):

```bash
npm run migrate
npm run migrate:status
```

Start the API:

```bash
npm run dev
# or for production mode
npm start
```

The API runs at `http://localhost:4000`. Verify:

```bash
curl http://localhost:4000/api/health
```

Expected response: `{"status":"ok","database":"up", ...}`

### 4. Configure and run the frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create the frontend environment file:

```powershell
# Windows (PowerShell)
Copy-Item .env.example .env
```

```bash
# macOS / Linux
cp .env.example .env
```

`frontend/.env`:

```dotenv
VITE_API_URL=http://localhost:4000
```

Start the dev server:

```bash
npm run dev
```

Open `http://localhost:5173`. Submitting either contact form should create a row in `contact_submissions`.

### 5. Build the frontend (production)

```bash
cd frontend
npm run build
npm run preview   # optional local preview of the build
```

The production build is generated in `frontend/dist/`.

## API Reference

Base URL (local): `http://localhost:4000`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | API/DB health status |
| POST | `/api/contacts` | Public | Create a contact submission (`quote` or `call`) |
| GET | `/api/contacts` | `x-api-key` | List submissions (`page`, `limit`, `type`, `status`, `search`) |
| GET | `/api/contacts/:id` | `x-api-key` | Get a single submission |
| PATCH | `/api/contacts/:id/status` | `x-api-key` | Update status (`new`, `contacted`, `qualified`, `archived`) |

### Example: create a quote submission

```bash
curl -X POST http://localhost:4000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "type": "quote",
    "name": "Rohan Deshmukh",
    "email": "rohan@vastracraft.in",
    "company": "VastraCraft Retail Pvt. Ltd.",
    "need": "Custom e-Commerce Platform",
    "brief": "We need a headless storefront with ERP sync and GST invoicing."
  }'
```

### Example: list submissions (admin)

```bash
curl http://localhost:4000/api/contacts \
  -H "x-api-key: YOUR_ADMIN_API_KEY"
```

## How to Deploy on a Shared Server

The steps below target a typical shared hosting setup (cPanel / CloudLinux) that supports **Node.js apps** and **MySQL**. If your host does not support Node.js, host the frontend on shared hosting and deploy the backend to a Node-friendly host (VPS, Render, Railway, etc.), then set `VITE_API_URL` to the backend URL.

### A. Prepare locally

1. Set production values in `backend/.env` (on the server) and `frontend/.env` (before build):
   - `frontend/.env`: `VITE_API_URL=https://api.yourdomain.com` (or your backend URL)
   - `backend/.env`: production DB credentials, `NODE_ENV=production`, `TRUST_PROXY=true` (when behind a proxy), and a strict `CORS_ORIGIN=https://yourdomain.com`.
2. Build the frontend:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
   This creates `frontend/dist/`.

### B. Create the MySQL database (cPanel)

1. cPanel → **MySQL Databases** → create a database (e.g. `cpuser_codekakida`).
2. Create a MySQL user and assign it to the database with **All Privileges**.
3. Note the host (often `localhost`), database name, username, and password.

### C. Deploy the backend (cPanel Node.js App)

1. Upload the `backend/` folder to your account (e.g. `~/apps/code-ka-kida-backend`) via File Manager or FTP/SFTP. Do **not** upload `node_modules` or your local `.env`.
2. cPanel → **Setup Node.js App** → **Create Application**:
   - **Node.js version:** 20.x (or the latest available >= 20)
   - **Application mode:** Production
   - **Application root:** `apps/code-ka-kida-backend`
   - **Application URL:** `api.yourdomain.com` (recommended subdomain) or a path
   - **Application startup file:** `src/server.js`
3. Add environment variables in the Node.js App screen (or create `backend/.env` on the server):

   ```dotenv
   NODE_ENV=production
   PORT=4000
   TRUST_PROXY=true
   CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=cpuser_dbuser
   DB_PASSWORD=your-db-password
   DB_NAME=cpuser_codekakida
   DB_SSL=false
   ADMIN_API_KEY=your-long-random-secret
   ```

4. From the Node.js App screen, click **Run NPM Install** (or open the app's virtualenv terminal and run `npm install`).
5. Run migrations in the app terminal:
   ```bash
   npm run migrate
   npm run migrate:status
   ```
6. Click **Restart**. Confirm the health check: `https://api.yourdomain.com/api/health`.
7. Enable SSL (cPanel → **SSL/TLS Status** / AutoSSL) for both the main domain and API subdomain.

### D. Deploy the frontend

1. Upload the **contents** of `frontend/dist/` to your site's document root (e.g. `public_html/` for `yourdomain.com`).
2. Because the app uses client-side routing, add an `.htaccess` file in `public_html/` so refreshing deep links works:

   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

3. Visit `https://yourdomain.com` and test both contact forms.

### E. Post-deploy checklist

- [ ] `GET /api/health` returns `{"status":"ok","database":"up"}`.
- [ ] Quote form submission creates a `quote` row in `contact_submissions`.
- [ ] Discovery-call submission creates a `call` row.
- [ ] `CORS_ORIGIN` contains only your real frontend domain(s).
- [ ] `ADMIN_API_KEY` is set and kept private.
- [ ] `DB_PASSWORD` and `.env` files are not publicly accessible.
- [ ] SSL is active (HTTPS) on frontend and API.

## Credits

- **Design (Google Stitch):** The website UI/design was generated using [Google Stitch](https://stitch.withgoogle.com/). The Stitch export (page designs and `code_ka_kida_design_system.md`) is included in `design/` and was used as the visual reference for the React implementation.
- **Fonts (Google Fonts):** [Fraunces](https://fonts.google.com/specimen/Fraunces), [Geologica](https://fonts.google.com/specimen/Geologica), [Azeret Mono](https://fonts.google.com/specimen/Azeret+Mono).
- **Icons:** [Material Symbols Outlined](https://fonts.google.com/icons) (Google Fonts).
- **Images:** Stock photography sourced from [Unsplash](https://unsplash.com) (used in `frontend/public/images` as equivalents for the original signed design-export image URLs).
- **Open-source libraries:** React, Vite, React Router, Tailwind CSS, Express, mysql2, Zod, Helmet, cors, express-rate-limit, Morgan, dotenv (see package manifests for full dependency lists).
