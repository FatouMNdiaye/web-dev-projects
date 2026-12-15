require("dotenv").config();
const { PrismaMariaDb } = require("@prisma/adapter-mariadb");
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

// Read database settings from environment variables
function getDbConfig() {
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl) {
    const url = new URL(dbUrl);
    return {
      host: url.hostname,
      port: Number(url.port || 3306),
      user: url.username,
      password: url.password,
      database: url.pathname.replace("/", ""),
      connectionLimit: 5,
    };
  }

  return {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "sunuflood_db",
    connectionLimit: 5,
  };
}

const adapter = new PrismaMariaDb(getDbConfig());
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminEmail = "admin@sunuflood.sn";
  const adminPassword = "admin123";

  // Check if admin already exists
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log("Admin already exists:", adminEmail);
    return;
  }

  // Hash the password before saving it
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  // Create the admin user
  const admin = await prisma.user.create({
    data: {
      name: "SunuFlood Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "Admin",
    },
  });

  console.log("Admin user created:");
  console.log("Email:", admin.email);
  console.log("Password:", adminPassword);
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
