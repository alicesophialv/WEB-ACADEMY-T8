/// <reference types="node" />
import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
// Load the generated client at runtime so TypeScript does not include files
// outside src/rootDir in the project compilation.
const { PrismaClient } = require("../../generated/prisma/client");

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST ?? "localhost",
  port: Number(process.env.DATABASE_PORT ?? 3306),
  user: process.env.DATABASE_USER ?? "root",
  password: process.env.DATABASE_PASSWORD ?? "",
  database: process.env.DATABASE_NAME ?? "lab05_compras",
  connectionLimit: 5,
});

export const prisma = new PrismaClient({ adapter });