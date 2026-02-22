import { NextRequest, NextResponse } from 'next/server';
import { pusher } from '@/lib/pusher';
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

    const body = await request.text();
    const params = new URLSearchParams(body);
    
    const socketId = params.get('socket_id');
    const channel = params.get('channel_name');

    if (!socketId || !channel) {
      return NextResponse.json(
        { error: 'Missing socket_id or channel_name' },
        { status: 400 }
      );
    }

    // Validate that the channel belongs to the user's group
    if (!channel.startsWith('group-chat-')) {
      return NextResponse.json(
        { error: 'Invalid channel' },
        { status: 403 }
      );
    }

    const groupId = channel.replace('group-chat-', '');
    if (groupId !== session.groupId) {
      return NextResponse.json(
        { error: 'Not authorized for this channel' },
        { status: 403 }
      );
    }

    // Authorize the subscription
    const auth = pusher.authenticate(socketId, channel, {
      user_id: session.studentId,
      user_info: {
        name: session.memberName,
      },
    });

    return NextResponse.json(auth);
  } catch (error) {
    console.error('Pusher auth error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
