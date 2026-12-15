const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const { PrismaMariaDb } = require("@prisma/adapter-mariadb");
const { PrismaClient } = require("@prisma/client");

const app = express();

// ----- MIDDLEWARE -----
// Allow the frontend to talk to this backend.
// We allow the configured CLIENT_URL and common local Vite ports (5173-5175).
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (for example Postman/curl) or allowed frontend origins
      const isVercel = origin && origin.endsWith(".vercel.app");
      if (!origin || allowedOrigins.includes(origin) || isVercel) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS: " + origin));
      }
    },
  })
);

// Allow JSON data in requests (limit increased for photo base64)
app.use(express.json({ limit: "5mb" }));

// ----- DATABASE CONNECTION (Prisma + MySQL) -----
// It supports DATABASE_URL (mysql://user:pass@host:port/dbname) for deployment. 
function getDbConfig() {
  const dbUrl = process.env.DATABASE_URL;

  if (dbUrl) {
    try {
      const url = new URL(dbUrl);
      const sslMode = (url.searchParams.get("ssl-mode") || url.searchParams.get("sslmode") || "").toUpperCase();
      const useSsl =
        process.env.DB_SSL === "true" ||
        sslMode === "REQUIRED" ||
        sslMode === "VERIFY_CA" ||
        sslMode === "VERIFY_IDENTITY" ||
        (url.hostname && url.hostname.includes("aivencloud.com"));

      const config = {
        host: url.hostname,
        port: Number(url.port || 3306),
        user: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
        database: url.pathname.replace("/", ""),
        connectionLimit: 5,
      };

      // Aiven MySQL requires SSL. This enables SSL for hosted databases.
      if (useSsl) {
        config.ssl = { rejectUnauthorized: false };
      }

      return config;
    } catch (error) {
      console.log("Could not parse DATABASE_URL, using DB_* variables.");
    }
  }

  const config = {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "sunuflood_db",
    connectionLimit: 5,
  };

  if (process.env.DB_SSL === "true") {
    config.ssl = { rejectUnauthorized: false };
  }

  return config;
}

const adapter = new PrismaMariaDb(getDbConfig());
const prisma = new PrismaClient({ adapter });


// ----- HELPER FUNCTIONS -----

// Create a JWT token for a user
function createToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || "dev_secret_change_me",
    { expiresIn: "7d" }
  );
}

// Middleware: check if the user is logged in
function authRequired(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Please log in first." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev_secret_change_me");
    req.user = decoded; // { id, email, role }
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired session. Please log in again." });
  }
}

// Middleware: check if the user is an admin
function adminRequired(req, res, next) {
  if (req.user.role !== "Admin") {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }
  next();
}

// Remove the password before sending user data to the frontend
function safeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

// ----- BASIC ROUTES -----
app.get("/", (req, res) => {
  res.send("SunuFlood Backend is running!");
});

app.get("/test-db", async (req, res) => {
  try {
    await prisma.user.findMany();
    res.send("MySQL connection successful!");
  } catch (error) {
    console.log(error);
    res.status(500).send("Database connection failed.");
  }
});

// =====================
// AUTH ROUTES
// =====================

// Register a new user
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Simple validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    // Check if the email is already used
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return res.status(400).json({ message: "This email is already registered." });
    }

    // Hash the password 
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user in the database
    const newUser = await prisma.user.create({
      data: {
        name: name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: "User",
      },
    });

    // Create a token so the user is logged in
    const token = createToken(newUser);

    res.status(201).json({
      message: "Account created successfully.",
      token: token,
      user: safeUser(newUser),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error during registration." });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    // Find the user by email
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      return res.status(400).json({ message: "Incorrect email or password." });
    }

    // Compare the password with the hashed password
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(400).json({ message: "Incorrect email or password." });
    }

    // Create a token
    const token = createToken(user);

    res.json({
      message: "Login successful.",
      token: token,
      user: safeUser(user),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error during login." });
  }
});

// Get the current logged-in user
app.get("/api/auth/me", authRequired, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    res.json({ user: safeUser(user) });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error." });
  }
});

// =====================
// REPORT ROUTES
// =====================

// Get public reports (validated ones) - used by the map
app.get("/api/reports/public", async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      where: { status: "Validated" },
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { name: true },
        },
      },
    });

    res.json(reports);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not load reports." });
  }
});

// Get all reports (admin only)
app.get("/api/reports", authRequired, adminRequired, async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    res.json(reports);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not load reports." });
  }
});

// Get the logged-in user's own reports
app.get("/api/reports/mine", authRequired, async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" },
    });

    res.json(reports);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not load your reports." });
  }
});

// Create a new report (logged-in users)
app.post("/api/reports", authRequired, async (req, res) => {
  try {
    const { place, landmark, severity, date, time, description, name, contact, photo, latitude, longitude } = req.body;

    // Simple validation
    if (!place || !severity || !date || !time || !description) {
      return res.status(400).json({ message: "Please fill in all required fields." });
    }

    if (description.trim().length < 10) {
      return res.status(400).json({ message: "Description must be at least 10 characters." });
    }

    // Create the report in the database
    const report = await prisma.report.create({
      data: {
        place: place,
        landmark: landmark || null,
        severity: severity,
        date: date,
        time: time,
        description: description,
        name: name || null,
        contact: contact || null,
        photo: photo || null,
        latitude: latitude ? Number(latitude) : null,
        longitude: longitude ? Number(longitude) : null,
        status: "Pending",
        userId: req.user.id,
      },
    });

    res.status(201).json({
      message: "Report submitted successfully.",
      report: report,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not save the report." });
  }
});

// Update a report status (admin only)
app.patch("/api/reports/:id/status", authRequired, adminRequired, async (req, res) => {
  try {
    const reportId = Number(req.params.id);
    const { status } = req.body;

    // Only allow these statuses
    const allowedStatuses = ["Pending", "Validated", "Rejected"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const report = await prisma.report.update({
      where: { id: reportId },
      data: { status: status },
    });

    res.json({ message: "Report status updated.", report: report });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not update the report." });
  }
});

// Delete a report (admin only)
app.delete("/api/reports/:id", authRequired, adminRequired, async (req, res) => {
  try {
    const reportId = Number(req.params.id);

    await prisma.report.delete({
      where: { id: reportId },
    });

    res.json({ message: "Report deleted." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not delete the report." });
  }
});

// =====================
// USER ROUTES (ADMIN)
// =====================

// Get all users (admin only)
app.get("/api/users", authRequired, adminRequired, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    res.json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not load users." });
  }
});

// Create a user (admin only)
app.post("/api/users", authRequired, adminRequired, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return res.status(400).json({ message: "This email already exists." });
    }

    // Only allow User or Admin roles
    const safeRole = role === "Admin" ? "Admin" : "User";
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name: name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: safeRole,
      },
    });

    res.status(201).json({
      message: "User created successfully.",
      user: safeUser(newUser),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not create the user." });
  }
});

// Update a user role (admin only)
app.patch("/api/users/:id/role", authRequired, adminRequired, async (req, res) => {
  try {
    const userId = Number(req.params.id);
    const { role } = req.body;

    if (role !== "User" && role !== "Admin") {
      return res.status(400).json({ message: "Invalid role." });
    }

    // Prevent admin from removing their own admin access by accident
    if (userId === req.user.id && role !== "Admin") {
      return res.status(400).json({ message: "You cannot change your own admin role." });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role: role },
    });

    res.json({ message: "User role updated.", user: safeUser(updatedUser) });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not update the user role." });
  }
});

// Delete a user (admin only)
app.delete("/api/users/:id", authRequired, adminRequired, async (req, res) => {
  try {
    const userId = Number(req.params.id);

    // Prevent admin from deleting their own account
    if (userId === req.user.id) {
      return res.status(400).json({ message: "You cannot delete your own account." });
    }

    // Delete the user's reports first (to avoid foreign key error)
    await prisma.report.deleteMany({
      where: { userId: userId },
    });

    await prisma.user.delete({
      where: { id: userId },
    });

    res.json({ message: "User deleted." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Could not delete the user." });
  }
});

// ----- START SERVER -----
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

