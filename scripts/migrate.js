#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('[v0] Starting database migration...');

try {
  // Ensure prisma directory exists
  const prismaDir = path.join(__dirname, '..', 'prisma');
  if (!fs.existsSync(prismaDir)) {
    fs.mkdirSync(prismaDir, { recursive: true });
    console.log('[v0] Created prisma directory');
  }

  // Check if schema.prisma exists
  const schemaPath = path.join(prismaDir, 'schema.prisma');
  if (!fs.existsSync(schemaPath)) {
    console.error('[v0] Error: schema.prisma not found');
    process.exit(1);
  }

  console.log('[v0] Running Prisma db push...');
  execSync('npx prisma db push --skip-generate', { 
    cwd: path.join(__dirname, '..'),
    stdio: 'inherit'
  });

  console.log('[v0] Database migration completed successfully!');
  
} catch (error) {
  console.error('[v0] Migration failed:', error.message);
  process.exit(1);
}
