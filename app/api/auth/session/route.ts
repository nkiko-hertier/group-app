import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await getSessionCookie();

    if (!session) {
      return NextResponse.json(
        { session: null },
        { status: 200 }
      );
    }

    return NextResponse.json({
      session,
    });
  } catch (error) {
    console.error('Session check error:', error);
    return NextResponse.json(
      { session: null },
      { status: 200 }
    );
  }
}
