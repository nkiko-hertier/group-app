import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { error: 'Group ID is required' },
        { status: 400 }
      );
    }

    const group = await prisma.studyGroup.findUnique({
      where: { id },
      include: {
        members: {
          select: {
            id: true,
            name: true,
            studentId: true,
            joinedAt: true,
          },
        },
        messages: {
          take: 50,
          orderBy: { createdAt: 'asc' },
          select: {
            id: true,
            content: true,
            authorName: true,
            createdAt: true,
          },
        },
      },
    });

    if (!group) {
      return NextResponse.json(
        { error: 'Study group not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: group.id,
      name: group.name,
      description: group.description,
      maxMembers: group.maxMembers,
      members: group.members,
      messages: group.messages,
      memberCount: group.members.length,
    });
  } catch (error) {
    console.error('Get group error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
