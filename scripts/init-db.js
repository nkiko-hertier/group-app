import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('[v0] Starting database initialization...');

  // Create sample study groups
  const group1 = await prisma.studyGroup.create({
    data: {
      name: 'Biology 101 Study Group',
      description: 'Preparing for midterm exam on cellular biology and genetics',
      studentCode: 'BIO101',
      passwordHash: await bcryptjs.hash('password123', 10),
      maxMembers: 6,
      createdAt: new Date(),
    },
  });

  const group2 = await prisma.studyGroup.create({
    data: {
      name: 'Calculus Advanced',
      description: 'Advanced calculus and differential equations discussion',
      studentCode: 'CALC301',
      passwordHash: await bcryptjs.hash('calculus456', 10),
      maxMembers: 6,
      createdAt: new Date(),
    },
  });

  console.log(`[v0] Created groups: ${group1.name}, ${group2.name}`);

  // Create sample members
  const member1 = await prisma.groupMember.create({
    data: {
      name: 'Alice Johnson',
      groupId: group1.id,
      joinedAt: new Date(),
    },
  });

  const member2 = await prisma.groupMember.create({
    data: {
      name: 'Bob Smith',
      groupId: group1.id,
      joinedAt: new Date(Date.now() + 1000),
    },
  });

  const member3 = await prisma.groupMember.create({
    data: {
      name: 'Charlie Davis',
      groupId: group2.id,
      joinedAt: new Date(),
    },
  });

  console.log('[v0] Created sample members');

  // Create sample messages
  await prisma.message.create({
    data: {
      content: 'Hey everyone! Looking forward to studying together.',
      memberName: member1.name,
      groupId: group1.id,
      createdAt: new Date(),
    },
  });

  await prisma.message.create({
    data: {
      content: 'Great! I have notes from last year that might help.',
      memberName: member2.name,
      groupId: group1.id,
      createdAt: new Date(Date.now() + 2000),
    },
  });

  console.log('[v0] Created sample messages');
  console.log('[v0] Database initialization complete!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('[v0] Error during initialization:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
