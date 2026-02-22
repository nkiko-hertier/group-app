import bcryptjs from 'bcryptjs';
import { cookies } from 'next/headers';

const SALT_ROUNDS = 10;
const SESSION_COOKIE_NAME = 'study_group_session';

export async function hashPassword(password: string): Promise<string> {
  return bcryptjs.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcryptjs.compare(password, hash);
}

export async function setSessionCookie(sessionData: {
  studentId: string;
  groupId: string;
  memberName: string;
}): Promise<void> {
  const cookieStore = await cookies();
  const sessionToken = Buffer.from(JSON.stringify(sessionData)).toString(
    'base64'
  );
  
  cookieStore.set(SESSION_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: '/',
  });
}

export async function getSessionCookie(): Promise<{
  studentId: string;
  groupId: string;
  memberName: string;
} | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionToken) {
    return null;
  }

  try {
    const sessionData = JSON.parse(
      Buffer.from(sessionToken, 'base64').toString('utf-8')
    );
    return sessionData;
  } catch {
    return null;
  }
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function generateStudentCode(): string {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}
