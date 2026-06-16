require("dotenv").config();
const { PrismaClient } = require("./generated/prisma");

const prisma = new PrismaClient();

async function main() {
  console.log("Testing connection to:", process.env.DATABASE_URL);
  try {
    const startTime = Date.now();
    const usersCount = await prisma.user.count();
    const endTime = Date.now();
    console.log(`✅ Connection SUCCESSFUL! Took ${endTime - startTime}ms`);
    console.log(`Users in database: ${usersCount}`);
  } catch (error) {
    console.error("❌ Connection FAILED!");
    console.error(error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
