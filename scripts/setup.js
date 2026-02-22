import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const projectRoot = path.join(__dirname, '..');

console.log('[Setup] Starting StudyHub database initialization...\n');

try {
  // Step 1: Generate Prisma client
  console.log('[Setup] Step 1/3: Generating Prisma client...');
  execSync('npx prisma generate', { 
    cwd: projectRoot,
    stdio: 'inherit'
  });
  console.log('[Setup] ✓ Prisma client generated\n');

  // Step 2: Push schema to database
  console.log('[Setup] Step 2/3: Creating database schema...');
  execSync('npx prisma db push --skip-generate', {
    cwd: projectRoot,
    stdio: 'inherit',
    env: { ...process.env, SKIP_ENV_VALIDATION: 'true' }
  });
  console.log('[Setup] ✓ Database schema created\n');

  // Step 3: Seed database with sample data
  console.log('[Setup] Step 3/3: Seeding database with sample data...');
  
  // Now import after Prisma is generated
  const { PrismaClient } = await import('@prisma/client');
  const prisma = new PrismaClient();

  // Check if data already exists
  const existingGroups = await prisma.studyGroup.count();
  
  if (existingGroups === 0) {
    // Create sample groups
    const group1 = await prisma.studyGroup.create({
      data: {
        name: 'Biology 101',
        description: 'General Biology course study group',
        password: 'bio123',
        studentCode: 'BIO101',
        maxMembers: 6,
        members: {
          create: [
            { studentName: 'Alice Johnson', studentId: 'STU001' },
            { studentName: 'Bob Smith', studentId: 'STU002' }
          ]
        }
      }
    });

    const group2 = await prisma.studyGroup.create({
      data: {
        name: 'Chemistry Lab',
        description: 'Chemistry experiments and discussion group',
        password: 'chem456',
        studentCode: 'CHEM101',
        maxMembers: 6,
        members: {
          create: [
            { studentName: 'Carol White', studentId: 'STU003' },
            { studentName: 'David Brown', studentId: 'STU004' }
          ]
        }
      }
    });

    // Add sample messages
    await prisma.message.create({
      data: {
        content: 'Welcome to Biology 101! Let\'s ace this exam together.',
        senderName: 'Alice Johnson',
        groupId: group1.id
      }
    });

    await prisma.message.create({
      data: {
        content: 'Great! I\'ve prepared some study notes to share.',
        senderName: 'Bob Smith',
        groupId: group1.id
      }
    });

    console.log('[Setup] ✓ Database seeded with sample data');
    console.log('[Setup] ✓ Created 2 study groups with members and messages\n');
  } else {
    console.log('[Setup] ✓ Database already contains data, skipping seed\n');
  }

  await prisma.$disconnect();

  console.log('[Setup] ✅ Database initialization complete!\n');
  console.log('[Setup] You can now run: npm run dev');

} catch (error) {
  console.error('[Setup] ❌ Error during setup:', error.message);
  process.exit(1);
}
