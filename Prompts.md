# Prompts Used to Build This Project

This file documents the prompts used with an AI coding agent to build the Code Ka Kida website and backend. They are written in a clean, reusable form so the project can be recreated or extended with similar instructions.

> Note: These prompts were run iteratively. After each step, the output was reviewed, the app was run locally, and follow-up prompts were given to fix issues or add the next feature.

---

## 1. Build the React website from the design

**Goal:** Convert the Stitch design export into a working React frontend.

```text
I have a website design created in Stitch (Google). I exported the design and kept it in the `design/` folder (it includes `code_ka_kida_design_system.md` and the page HTML references for Home, About Us, and Contact Us).

Build a proper React website from this design.

Requirements:
- Use a modern React setup (Vite) with clean component structure.
- Implement all pages from the design: Home, About Us, Contact Us.
- Match the design system (colors, typography, spacing, borders, shadows, buttons, motion) from `code_ka_kida_design_system.md`.
- Use React Router for navigation. The Contact page should support `/contact?mode=call` to open the discovery-call form.
- Make the layout responsive (mobile, tablet, desktop).
- Keep motion subtle (opacity/transform only) and respect `prefers-reduced-motion`.
- Use accessible markup (labels, semantic headings, keyboard/focus states, form validation states).
- Add a small API/client layer placeholder for the contact form so it can be connected to a backend later.
- Include a frontend README with run/build steps.
```

---

## 2. Build the contact-form backend (REST API + MySQL migration)

**Goal:** Create a Node.js/Express backend that stores both contact forms in the existing MySQL database.

```text
Go through `frontend/src/pages/Contact.jsx`. It contains two contact forms with different fields:
1. "Request a Project Quote" (quote form): name, email, company, need (service interest), brief.
2. "Book a Discovery Call" (call form): name, email, slot.

I want to develop a REST API to save the responses of these forms into a MySQL table.

Requirements:
- Create the backend in a separate `backend/` folder inside this project.
- Use Node.js + Express.
- Use MySQL (I already created the database named `code_ka_kida`).
- Write a migration to create the table(s) needed to store contact form submissions.
- The migration should support both form types (quote and call), with shared fields and type-specific nullable fields.
- Add a public POST endpoint to save form submissions.
- Add validation (required fields, email format, max lengths) and return clear JSON error responses.
- Add basic security: Helmet, CORS allowlist, rate limiting for public submissions, JSON body size limit, and parameterized SQL queries.
- Add admin-protected endpoints to list/view/update submission status (use an API key from env).
- Add a health check endpoint that verifies DB connectivity.
- Use environment variables (`.env.example`) for DB credentials, port, CORS origin, and admin key.
- Add scripts/commands for running migrations and starting the server.
- Add a backend README with setup, migration, and API usage.
```

---

## 3. Connect the frontend contact forms to the backend

**Goal:** Replace the local-only form success state with a real API call.

```text
Wire the React Contact page forms to the backend API.

Requirements:
- POST quote submissions to the backend with the correct payload (`type`, `name`, `email`, `company`, `need`, `brief`).
- POST discovery-call submissions with the correct payload (`type`, `name`, `email`, `slot`).
- Read the backend base URL from a frontend env variable (e.g. `VITE_API_URL`) with a sensible local default.
- Show loading/disabled state while submitting.
- Show the existing success message after a successful save.
- Show a user-friendly error message when the API request fails or validation fails.
- Reset the form only after a successful submission.
- Keep the existing UI/design intact.
```

---

## 4. Run the migration

**Goal:** Apply the database migration using the configured credentials.

```text
I have provided the database password in `backend/.env`. Go ahead and run the migration.

After running it:
- confirm the migration was applied,
- verify the `contact_submissions` table/columns exist,
- and make sure the backend can connect to the database.
```

---

## 5. Create project documentation

**Goal:** Add a root README and a prompt log for the full project.

```text
Create a common README file for this project, with proper setup steps.

Include:
1. Project name and description
2. Features
3. Technologies and tools used
4. Setup guide
5. How to deploy on a shared server
6. Credits if any resources from free sources were used

Also add one file named `Prompts.md` and add all the prompts we used to create this whole project. Use your intelligence to create a good prompt and write into this file.
```

---

## Suggested follow-up prompts (optional)

These are useful next prompts if you continue building the project:

```text
Add an admin page (protected) to view contact submissions, filter by type/status, and mark a lead as contacted/qualified/archived.
```

```text
Add email notifications when a new quote or discovery-call submission is saved (e.g., via SMTP or a transactional email provider), with environment-based configuration.
```

```text
Add basic spam protection to the contact forms (honeypot field + server-side validation) without hurting accessibility.
```

```text
Write deployment-ready configs for a VPS (Nginx reverse proxy + PM2 for the backend + static frontend build) and document the DNS/SSL steps.
```
