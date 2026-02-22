import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('[v0] Starting database seed...');
  
  try {
    // Create sample study groups
    const group1 = await prisma.studyGroup.create({
      data: {
        name: 'Advanced Calculus Study Group',
        subject: 'Mathematics',
        description: 'Preparing for the final exam together',
        studentCode: 'CALC2024',
        password: 'group123', // In production, this would be hashed
        createdAt: new Date(),
      },
    });

    const group2 = await prisma.studyGroup.create({
      data: {
        name: 'Physics 101',
        subject: 'Physics',
        description: 'Discussing quantum mechanics and thermodynamics',
        studentCode: 'PHYS101',
        password: 'physics456',
        createdAt: new Date(),
      },
    });

    console.log('[v0] Created study groups:', group1.id, group2.id);

    // Add members to groups
    const member1 = await prisma.groupMember.create({
      data: {
        groupId: group1.id,
        name: 'Alice Johnson',
        joinedAt: new Date(),
      },
    });

    const member2 = await prisma.groupMember.create({
      data: {
        groupId: group1.id,
        name: 'Bob Smith',
        joinedAt: new Date(),
      },
    });

    const member3 = await prisma.groupMember.create({
      data: {
        groupId: group2.id,
        name: 'Carol White',
        joinedAt: new Date(),
      },
    });

    console.log('[v0] Added members to groups');

    // Add sample messages
    await prisma.message.create({
      data: {
        groupId: group1.id,
        memberName: 'Alice Johnson',
        content: 'Hey everyone! Should we focus on derivatives or integrals first?',
        createdAt: new Date(Date.now() - 3600000),
      },
    });

    await prisma.message.create({
      data: {
        groupId: group1.id,
        memberName: 'Bob Smith',
        content: 'I think we should start with derivatives and build up to integrals',
        createdAt: new Date(Date.now() - 1800000),
      },
    });

    await prisma.message.create({
      data: {
        groupId: group2.id,
        memberName: 'Carol White',
        content: 'Who wants to discuss the wave function first?',
        createdAt: new Date(),
      },
    });

    console.log('[v0] Database seeded successfully!');
    console.log('[v0] Sample groups created:');
    console.log(`  - ${group1.name} (${group1.studentCode})`);
    console.log(`  - ${group2.name} (${group2.studentCode})`);
  } catch (error) {
    console.error('[v0] Seed error:', error.message);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main();
