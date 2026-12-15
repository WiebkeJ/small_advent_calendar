# Small Advent Calendar

A 24-door advent calendar built with Vue 3, TypeScript, Vite, Bun, Express, routing-controllers, and PostgreSQL. The frontend displays the selected calendar as a 5x5 grid (with the center reserved as an empty tile), and each door can reveal an image after its day has arrived.

## Project structure

- `frontend/` - Vue 3 + Vite application.
- `backend/` - Bun + Express API and PostgreSQL entities/repositories.
- `backend/src/migration/` - Ordered SQL migrations for the `advent` schema and seed data.
- `init/01-init_db.sql` - Creates the `advent` PostgreSQL schema when the database container is first initialized.
- `compose.yml` - Runs the frontend, backend, and PostgreSQL services.
- `frontend/public/calendar/` - Door images served by the frontend.

## Prerequisites

- Docker with Docker Compose
- Or a local installation of Bun and PostgreSQL

The frontend and backend each have their own `package.json`, `bun.lock`, and Bun dependencies. Install them from their respective directories.

## Quick start with Docker

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Set values for `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `.env`.

3. Start PostgreSQL, the backend, and the frontend:

   ```bash
   docker compose up --build
   ```

4. Open [http://localhost:5173](http://localhost:5173).

The services are available at:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000/api`
- PostgreSQL: `localhost:5432`

Docker Compose initializes a PostgreSQL database and creates the `advent` schema. The SQL migrations in `backend/src/migration/` still need to be applied to create and seed the tables, unless you apply an equivalent migration process before starting the backend.

## Database migrations

Apply the migrations in numeric order against the database. For example, with `psql` and `DATABASE_URL` configured:

```bash
psql "$DATABASE_URL" -f backend/src/migration/001-create_user_table.sql
psql "$DATABASE_URL" -f backend/src/migration/002-create_advent_calendar_and_door_table.sql
psql "$DATABASE_URL" -f backend/src/migration/003-initialize_advent_calendar_data.sql
psql "$DATABASE_URL" -f backend/src/migration/004-initialize_doors_for_art_calendar.sql
```

The seeded migration creates the calendar **Advent Calendar Art** and 24 doors. Each door stores a file name in `picture_url`, a door number, and a grid position. For the frontend, `picture_url` must match a file in `frontend/public/calendar/`.

## Changing the pictures

The example calendar contains image files under `frontend/public/calendar/`. Users must upload and maintain their own image files because of copyright restrictions.

To replace a picture:

1. Use only images you own or have permission/license to use.
2. Copy the replacement image into `frontend/public/calendar/`.
3. Update the `picture_url` value in `backend/src/migration/004-initialize_doors_for_art_calendar.sql` if you also want fresh installations to use the new file name.
4. For an already initialized database, update the matching door:

   ```sql
   UPDATE advent.doors
   SET picture_url = 'my-own-image.png'
   WHERE advent_calendar_id = (
     SELECT id
     FROM advent.advent_calendars
     WHERE title = 'Advent Calendar Art'
   )
   AND door_number = 1;
   ```

For example, door 1 uses `brabazon_temple.png`, while door 24 uses `van_gogh_self_portrait.png` in the seed migration. Replace or add exactly 24 images and set each door's `picture_url` to the corresponding file name. Keep file names relative to `frontend/public/calendar/` and don't include an absolute or API URL.

## Local development

Create the environment file and set the database values. The backend's `DATABASE_URL` must point to your PostgreSQL database, for example:

```dotenv
DATABASE_URL=postgres://your_user:your_password@localhost:5432/your_database
PORT=3000
```

Install and run the backend:

```bash
cd backend
bun install --frozen-lockfile
bun run dev
```

In another terminal, install and run the frontend:

```bash
cd frontend
bun install --frozen-lockfile
bun run dev
```

Frontend scripts:

- `bun run dev` - Start Vite.
- `bun run build` - Type-check Vue/TypeScript and create a production build.
- `bun run preview` - Preview the production build.

Backend scripts:

- `bun run dev` or `bun run start` - Start the API.
- `bun run typecheck` - Run TypeScript checking.
- `bun run build` - Compile TypeScript.

The API base URL is currently fixed to `http://localhost:3000/api` in the frontend and is available at `GET /api/advent-calendars`.

## Door behavior

The frontend loads the first calendar returned by the API and places doors according to their `position` values. It compares `doorNumber` with the current calendar date's day number. A door is therefore visible when `doorNumber` is less than the current day of the month.

The repository should be configured or tested carefully around December if this is intended as a year-specific advent calendar.

## Copyright and image use

Only include image files that you have permission to use. The repository's demo calendar is an example and must not be assumed to grant rights to every image in `frontend/public/calendar/`. Before distributing a deployed calendar:

- Replace the bundled demo images with your own or appropriately licensed images.
- Verify the usage rights and source of every replacement image.
- Include required attribution where a license requires it.
- Update image references in both the seed migration and any existing database, if the file names change.
