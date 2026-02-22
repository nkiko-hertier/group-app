#!/usr/bin/env node

/**
 * Database setup script
 * Run this after installing dependencies to set up the database
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Setting up database...');
  
  // The schema will be created automatically when Prisma first connects
  // This script just validates the connection
  try {
    await prisma.$executeRaw`SELECT 1`;
    console.log('Database connection successful!');
    console.log('Database is ready to use.');
  } catch (error) {
    console.error('Failed to connect to database:', error);
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
