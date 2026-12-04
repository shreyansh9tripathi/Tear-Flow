# Backend setup

## Local setup

1. Copy `backend/.env.example` to `backend/.env` and set the PostgreSQL connection values.
2. Set `JWT_SECRET` to a random secret of at least 32 characters. Generate one with:

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
   ```

3. Set `FRONTEND_ORIGINS` to the exact frontend origin (for local Vite, `http://localhost:5173`).
4. Install and initialize the backend:

   ```sh
   cd backend
   npm install
   npm run db:migrate
   npm run admin:create
   npm run dev
   ```

   `admin:create` asks for a username, email, and a password (12-72 characters); password input is masked. Skip it if an admin account already exists.

   If you already have an admin account but forgot its password, run `npm run admin:reset-password`. Enter the account email/username and a new password when prompted.

5. In the repository root, copy `.env.example` to `.env.local` and set `VITE_API_URL` to the backend URL.

The admin login is at `/admin/login`. Once signed in, open **Enquiries** to view contact messages and quote requests, or **Add Client** to save onboarding and consent details. Enquiry and client administration require an admin JWT; public contact and quote forms remain available.

Admins can update an enquiry status with
`PATCH /api/admin/inquiries/:type/:id`, using `type` `quote` or `contact` and a JSON
body such as `{"status":"contacted"}`. Status is free-form text up to 50 characters.
The response includes the updated enquiry status. The endpoint requires an admin
Bearer token.

## Database tables

`001_initial_schema.sql` creates:

- `quote_requests` — submissions from **Get a Quote**.
- `contact_requests` — legacy table retained by the initial migration; the Contact API no longer writes to it.
- `admin_users` — admin usernames, emails and password hashes (never plain-text passwords).

The Contact API writes to the existing PostgreSQL `contacts` table (name, email, optional phone, subject and message).

`002_consent_tables.sql` creates:

- `clients` — client onboarding details and consent/signature confirmations.
- `client_documents` — metadata for the signed consent file. The file itself is kept in the backend's private upload directory.

Run the migrations in order with `npm run db:migrate`, or execute the SQL files in the same order in PostgreSQL Query Tool.
The consent form submits to `POST /api/clients`. This admin-only endpoint saves consent details and the signed-file metadata; the uploaded file stays in the backend's private upload directory.

`003_enquiry_status.sql` adds a `status` column to quote and contact enquiries, defaulting existing and new records to `new`.

## Deployment

- Deploy the frontend and backend separately if desired. Set `VITE_API_URL` to the deployed backend URL at frontend build time.
- Set backend `FRONTEND_ORIGINS` to the exact deployed frontend origin(s), comma-separated.
- Configure the database and `JWT_SECRET` as deployment secrets; never commit `.env` files.
- Run `npm run db:migrate` against the deployment database before starting the API.
- Run `npm test` from `backend` before deploying.
