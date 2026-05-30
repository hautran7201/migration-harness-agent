import { NextRequest, NextResponse } from 'next/server';
import usersData from '@/data/users.json';
import { User } from '@/types/user';

interface StoredUser extends User {
  password: string;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json(
      { success: false, error: 'Email and password are required' },
      { status: 400 }
    );
  }

  const user = (usersData as StoredUser[]).find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return NextResponse.json(
      { success: false, error: 'Invalid email or password' },
      { status: 401 }
    );
  }

  // Exclude password from response
  const { password: _, ...safeUser } = user;

  return NextResponse.json({ success: true, user: safeUser });
}
