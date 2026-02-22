import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { broadcastMessage } from '@/lib/pusher';
import { getSessionCookie } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getSessionCookie();
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { content, groupId } = body;

    if (!content || !groupId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate that the user is in the group
    const member = await prisma.groupMember.findFirst({
      where: {
        groupId,
        studentId: session.studentId,
      },
    });

    if (!member) {
      return NextResponse.json(
        { error: 'Not a member of this group' },
        { status: 403 }
      );
    }

    // Save message to database
    const message = await prisma.message.create({
      data: {
        content,
        authorName: member.name,
        groupId,
      },
    });

    // Broadcast to Pusher
    await broadcastMessage(groupId, 'new-message', {
      id: message.id,
      content: message.content,
      authorName: message.authorName,
      createdAt: message.createdAt,
    });

    return NextResponse.json({
      success: true,
      message: {
        id: message.id,
        content: message.content,
        authorName: message.authorName,
        createdAt: message.createdAt,
      },
    });
  } catch (error) {
    console.error('Post message error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
