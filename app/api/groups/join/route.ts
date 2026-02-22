import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPassword, setSessionCookie, generateStudentCode } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { groupId, password, memberName } = body;

    if (!groupId || !password || !memberName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Find the group
    const group = await prisma.studyGroup.findUnique({
      where: { id: groupId },
      include: { members: true },
    });

    if (!group) {
      return NextResponse.json(
        { error: 'Study group not found' },
        { status: 404 }
      );
    }

    // Check if group is full
    if (group.members.length >= group.maxMembers) {
      return NextResponse.json(
        { error: 'Study group is full' },
        { status: 400 }
      );
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, group.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      );
    }

    // Check if member already exists in group
    const existingMember = await prisma.groupMember.findFirst({
      where: {
        groupId,
        name: memberName,
      },
    });

    if (existingMember) {
      return NextResponse.json(
        { error: 'Member already in this group' },
        { status: 400 }
      );
    }

    // Create new member
    const studentId = generateStudentCode();
    const member = await prisma.groupMember.create({
      data: {
        name: memberName,
        studentId,
        groupId,
      },
    });

    // Set session cookie
    await setSessionCookie({
      studentId: member.studentId,
      groupId,
      memberName: member.name,
    });

    return NextResponse.json({
      success: true,
      member: {
        id: member.id,
        name: member.name,
        studentId: member.studentId,
      },
      group: {
        id: group.id,
        name: group.name,
      },
    });
  } catch (error) {
    console.error('Join group error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
