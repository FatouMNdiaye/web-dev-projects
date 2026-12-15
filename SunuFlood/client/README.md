# SunuFlood 🌊

### Flood Reporting and Monitoring Platform

SunuFlood is a full-stack web application designed to help people report and monitor flood situations.

The platform allows users to submit flood reports, view validated reports on a public map, and follow the status of their reports. Administrators can manage reports and users through an admin dashboard.

## Features

### 1. User Authentication
- User registration and login.
- Secure password hashing with bcrypt.
- JWT-based authentication.
- Role-based access control.

### 2. Flood Reporting
- Submit a flood report.
- Add the location, severity, date, and time.
- Add a description and a photo.
- Include geographical coordinates.
- View personal reports and their status.

### 3. Public Map
- Display validated flood reports.
- View reported flood locations.

### 4. Admin Dashboard
- View all flood reports.
- Validate or reject reports.
- Update report status.
- View and manage users.
- Change user roles.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development tool |
| Node.js | Backend runtime |
| Express.js | Backend framework and API |
| MySQL | Database |
| Prisma ORM | Database management |
| bcryptjs | Password hashing |
| JSON Web Token (JWT) | Authentication |
| CSS | Styling |

## Project Structure

```text
SunuFlood/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── ...
│   ├── .env
│   └── package.json
│
└── server/
    ├── prisma/
    │   └── schema.prisma
    ├── server.js
    ├── package.json
    └── .env
```

## Installation and Setup

### Requirements

Make sure you have installed:
- Node.js
- npm
- MySQL

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SunuFlood
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
DATABASE_URL="your_mysql_connection_url"
JWT_SECRET="your_secret_key"
CLIENT_URL="http://localhost:5175"
```

Configure your MySQL database and Prisma schema.

Then generate the Prisma Client using:

```bash
npx prisma generate
```

Run database migrations if they are configured:

```bash
npx prisma migrate dev
```

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5175
```

## Main API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/reports/public` | Get validated reports |
| POST | `/api/reports` | Submit a report |
| GET | `/api/reports/mine` | Get personal reports |
| GET | `/api/reports` | Get all reports (Admin) |
| PATCH | `/api/reports/:id/status` | Update report status (Admin) |
| DELETE | `/api/reports/:id` | Delete a report |
| GET | `/api/users` | Get users (Admin) |
| POST | `/api/users` | Create a user (Admin) |
| PATCH | `/api/users/:id/role` | Update user role (Admin) |
| DELETE | `/api/users/:id` | Delete a user (Admin) |

## User Roles

**User**
- Create an account.
- Submit flood reports.
- View personal reports.

**Admin**
- View all reports.
- Validate or reject reports.
- Manage users.
- Update user roles.

## Database Models

SunuFlood uses two main database models:

- **User:** stores user information, email, hashed password, and role.
- **Report:** stores flood report information, including location, severity, date, time, description, status, photo, and geographical coordinates.

## Future Improvements

Possible future improvements include:
- Real-time flood notifications.
- Improved geographical location accuracy.
- More advanced flood statistics.
- Additional reporting features.

## Project Goal

SunuFlood aims to make flood reporting more accessible and help centralize information about affected areas.

---

**SunuFlood — Report. Monitor. Stay Informed.**