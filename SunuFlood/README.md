# SunuFlood

SunuFlood is a full-stack web application for community flood reporting in Senegal.  
Users can create an account, report flood situations, and view validated flood reports on a map. Administrators can review reports and manage users.

This project was built for the DAUST Web Development course.

## Project overview

SunuFlood helps communities share flood observations in a simple way:

- **Users** can register, log in, and submit flood reports (location, severity, date/time, description, optional photo).
- **Admins** can review submitted reports, validate or reject them, delete reports, and manage user accounts/roles.
- **Public visitors** can view the flood map and see **validated** reports only.

## Main features

- User registration and login (secure authentication with JWT)
- Role-based authorization (`User` and `Admin`)
- Flood report submission form (with photo upload support)
- Admin dashboard with report statistics and report management
- User management (admin can add users, change roles, delete users)
- Flood map (Leaflet + OpenStreetMap) showing validated reports
- MySQL database with Prisma ORM
- REST API built with Node.js and Express

## Tech stack

### Frontend (`client/`)
- React (Vite)
- React Router
- Leaflet / React-Leaflet-ready setup (Leaflet used directly)
- CSS

### Backend (`server/`)
- Node.js
- Express
- Prisma ORM
- MySQL
- JWT (`jsonwebtoken`) for authentication
- `bcryptjs` for password hashing
- `cors`, `dotenv`

### Database
- MySQL (`sunuflood_db`)
- Prisma schema and migrations in `server/prisma/`

## Project structure (new version only)

```text
SunuFlood/
  client/                 # React frontend (NEW version)
    src/
      components/         # Navbar, ProtectedRoute
      pages/              # Home, Map, Report, Auth, AdminDashboard
      styles/             # CSS files
      utils/api.js        # API helper (fetch + token)
  server/                 # Node.js backend (NEW version)
    prisma/
      schema.prisma       # Prisma models (User, Report)
      migrations/         # Prisma migrations
      seed.js             # Creates demo admin user
    server.js             # Express API server
  README.md
```

> Note: The repository also contains old static HTML/CSS/JS files at the root from an earlier version. The **new version** is the React app in `client/` and the Express API in `server/`.

## How the application works (full-stack flow)

1. The **React frontend** (`client/`) displays pages and sends HTTP requests using `fetch` (see `client/src/utils/api.js`).
2. The **Express backend** (`server/server.js`) receives requests on API routes like `/api/auth/login` and `/api/reports`.
3. The backend uses **Prisma** (`server/prisma/schema.prisma`) to read/write data in the **MySQL** database.
4. The backend sends a JSON response back to the frontend.
5. The frontend updates the UI (for example: login state, reports list, map markers, admin dashboard).

### Example flow (report submission)
- User fills the report form in `client/src/pages/Report.jsx`
- Frontend sends `POST /api/reports` with the JWT token
- Backend verifies the token, validates the data, then saves the report with Prisma
- Admin validates the report in the dashboard
- The map loads validated reports from `GET /api/reports/public`

## Authentication and authorization

- **Registration/Login**: handled by backend routes (`/api/auth/register`, `/api/auth/login`)
- **Passwords**: hashed with `bcryptjs` before being stored in MySQL
- **Authentication**: JWT token is returned at login/register and stored in `localStorage` on the frontend
- **Protected API routes**: backend checks `Authorization: Bearer <token>`
- **Authorization (roles)**:
  - `User`: can submit reports
  - `Admin`: can access admin API routes (manage reports/users)
- **Frontend protection**: `client/src/components/ProtectedRoute.jsx` blocks pages based on login/role

### Demo admin account (after seeding)
- Email: `admin@sunuflood.sn`
- Password: `admin123`

## Database models (Prisma)

Defined in `server/prisma/schema.prisma`:

- **User**: `id`, `name`, `email`, `password`, `role`, `createdAt`, relation to reports
- **Report**: `id`, `place`, `landmark`, `severity`, `date`, `time`, `description`, `name`, `contact`, `status`, `photo`, `latitude`, `longitude`, `userId`, `createdAt`

## Setup and run locally

### Prerequisites
- Node.js (v18+ recommended)
- MySQL running locally
- A MySQL database named `sunuflood_db` (or update the env values)

### 1) Backend setup (`server/`)

```bash
cd server
npm install
```

Create a `.env` file in `server/` (you can copy `server/.env.example`) and set:
- `DATABASE_URL` (or `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`)
- `JWT_SECRET`
- `PORT` (default 5000)
- `CLIENT_URL` (default `http://localhost:5173`)

Run Prisma migration/generate (if needed) and seed:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run seed
npm run dev
```

Backend runs on: `http://localhost:5000`

### 2) Frontend setup (`client/`)

```bash
cd client
npm install
```

Create a `.env` file in `client/` (see `client/.env.example`):

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

## API endpoints (summary)

### Auth
- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login and receive JWT token
- `GET /api/auth/me` - get current logged-in user (auth required)

### Reports
- `GET /api/reports/public` - get validated reports (public)
- `POST /api/reports` - create report (auth required)
- `GET /api/reports/mine` - get current user's reports (auth required)
- `GET /api/reports` - get all reports (admin only)
- `PATCH /api/reports/:id/status` - update report status (admin only)
- `DELETE /api/reports/:id` - delete report (admin only)

### Users (admin only)
- `GET /api/users`
- `POST /api/users`
- `PATCH /api/users/:id/role`
- `DELETE /api/users/:id`

## Deployment (recommended)

### Backend (Render)
1. Push the project to GitHub.
2. Create a **Web Service** on Render pointing to the `server/` folder.
3. Set build/start commands:
   - Build command: `npm install && npm run prisma:generate && npm run prisma:deploy`
   - Start command: `npm start`
4. Add environment variables on Render:
   - `DATABASE_URL` (MySQL hosted database connection string)
   - `JWT_SECRET` (long random secret)
   - `CLIENT_URL` (your deployed frontend URL, for example https://your-frontend.vercel.app)
   - `DB_*` variables are optional if `DATABASE_URL` is set
5. (Optional) Run seed in the Render shell to create the demo admin:
   - `npm run seed`

### Frontend (Vercel / Netlify / Render)
1. Deploy the `client/` folder.
2. Set environment variable:
   - `VITE_API_URL` = your deployed backend URL (Render)
3. Build command: `npm run build`
4. Output directory: `dist`

## Notes for the oral presentation

You should be able to explain:
- **Frontend**: React pages/components, routing, forms, fetching API data
- **Backend**: Express routes, middleware, validation, JWT auth
- **Database**: MySQL tables created by Prisma migrations
- **ORM**: Prisma schema + Prisma Client queries (`create`, `findMany`, `update`, `delete`)
- **Auth/AuthZ**: password hashing, JWT login token, admin-only routes
- **Main flow**: React -> Express API -> Prisma -> MySQL -> JSON response -> React UI

## Known limitations / future improvements

- Photo uploads are stored as base64 strings in the database (simple for a class project, but not ideal for large-scale apps).
- Map coordinates are inferred from known place names for some Dakar-area locations; unknown places may appear in the list without a marker.
- Deployment requires a hosted MySQL database (local MySQL is only for development).

## Author

SunuFlood - DAUST Web Development Project

