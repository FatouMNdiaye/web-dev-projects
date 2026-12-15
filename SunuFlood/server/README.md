# SunuFlood Backend (Server)

Node.js + Express API for SunuFlood.

## Run locally

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env` and fill in your MySQL values.
3. Generate Prisma client (also runs on install):
   `npm run prisma:generate`
4. Run migrations:
   `npm run prisma:migrate`
5. (Optional) Create the demo admin:
   `npm run seed`
6. Start the server:
   `npm run dev`

Server runs on `http://localhost:5000` by default.

## API routes (main)

- `POST /api/auth/register` - create account
- `POST /api/auth/login` - login (returns JWT token)
- `GET /api/auth/me` - current logged-in user (requires token)
- `POST /api/reports` - create a flood report (logged-in user)
- `GET /api/reports/public` - validated reports (for the map)
- `GET /api/reports` - all reports (admin)
- `PATCH /api/reports/:id/status` - validate/reject report (admin)
- `DELETE /api/reports/:id` - delete report (admin)
- `GET /api/users` - list users (admin)
- `POST /api/users` - create user (admin)
- `PATCH /api/users/:id/role` - change role (admin)
- `DELETE /api/users/:id` - delete user (admin)

## Notes

- Passwords are hashed with `bcryptjs`.
- Authentication uses JWT tokens (`Authorization: Bearer <token>`).
- Database access is done with Prisma ORM (`prisma/schema.prisma`).
