# Quill sample app

A minimal Vite + React + Express app that renders a Quill dashboard. The frontend is just a `QuillProvider` and a dashboard page; tenant scoping happens in the server only.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the sample database (needs a local Postgres and the `psql`/`createdb` client tools):

   ```bash
   npm run db:seed
   ```

   This creates the `quill_sample` database if it is missing and loads `db/seed.sql`: three organizations (`org_acme`, `org_globex`, `org_initech`) and 90 orders with dates relative to today. It is safe to rerun. Set `DATABASE_URL` in `.env` first if your Postgres is not on `localhost:5432`.

   After `quill env create`, give the Quill CLI the tables' columns; it never connects to your database itself. Use the `DATABASE_URL` from `.env` if yours is not the default:

   ```bash
   quill schema columns --query | psql "postgresql://postgres@localhost:5432/quill_sample" --csv > columns.csv
   quill schema columns --import columns.csv
   ```

   Or, with the server of step 4 running, read them through its `/admin-quill` endpoint. This prints a `node -e` command; run it as printed:

   ```bash
   quill schema columns --script http://localhost:3456/admin-quill
   ```

   Either way, this saves `.quill/tableSchemaData.json` in this folder. `quill schema create` reads it, so run every `quill` command from this folder.

3. Copy `.env.example` to `.env` and fill in your Quill keys (`QUILL_PRIVATE_KEY`, `QUILL_PUBLIC_KEY`, `VITE_QUILL_PUBLIC_KEY`).

4. Start the server and client:

   ```bash
   npm run dev
   ```

   The server listens on `3456` and Vite on `5174`, proxying `/quill` to the server. The server's `/admin-quill` endpoint passes `adminEnabled: true` for `quill schema columns --script`; `QuillProvider` never posts to it. Before deploying, remove it or put it behind your own admin authorization.

## Data model

| Table | Columns |
| --- | --- |
| `organizations` | `id`, `name`, `plan`, `created_at` |
| `orders` | `id`, `organization_id` (tenant key), `customer_name`, `category`, `status`, `quantity`, `amount`, `created_at` |

The `orders` virtual table in Quill selects every column of `public.orders`, with `organization_id` as the tenant field.
