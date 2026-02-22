import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, setSessionCookie, generateStudentCode } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, password, adminName, maxMembers = 6 } = body;

    if (!name || !password || !adminName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate password length
    if (password.length < 4) {
      return NextResponse.json(
        { error: 'Password must be at least 4 characters' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Generate unique student code
    let studentCode = generateStudentCode();
    let isUnique = false;
    
    while (!isUnique) {
      const existing = await prisma.studyGroup.findUnique({
        where: { studentCode },
      });
      if (!existing) {
        isUnique = true;
      } else {
        studentCode = generateStudentCode();
      }
    }

    // Create group
    const group = await prisma.studyGroup.create({
      data: {
        name,
        description: description || null,
        password: hashedPassword,
        studentCode,
        maxMembers: Math.min(maxMembers, 6), // Cap at 6 members
      },
    });

    // Add admin as first member
    const adminStudentId = generateStudentCode();
    const adminMember = await prisma.groupMember.create({
      data: {
        name: adminName,
        studentId: adminStudentId,
        groupId: group.id,
      },
    });

    // Set session cookie
    await setSessionCookie({
      studentId: adminMember.studentId,
      groupId: group.id,
      memberName: adminMember.name,
    });

    return NextResponse.json({
      success: true,
      group: {
        id: group.id,
        name: group.name,
        studentCode: group.studentCode,
      },
      member: {
        id: adminMember.id,
        name: adminMember.name,
        studentId: adminMember.studentId,
      },
    });
  } catch (error) {
    console.error('Create group error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
