import { NextRequest, NextResponse } from 'next/server';
import usersData from '@/data/users.json';
import { User, Address } from '@/types/user';

interface StoredUser extends User {
  password: string;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, phone, password } = body;

  if (!name || !email || !password) {
    return NextResponse.json(
      { success: false, error: 'Name, email, and password are required' },
      { status: 400 }
    );
  }

  const existingUser = (usersData as StoredUser[]).find((u) => u.email === email);

  if (existingUser) {
    return NextResponse.json(
      { success: false, error: 'Email already registered' },
      { status: 409 }
    );
  }

  // Create new user (in-memory only for mock)
  const newUser: User = {
    id: `user-${Date.now()}`,
    email,
    name,
    phone,
    addresses: [],
  };

  return NextResponse.json({ success: true, user: newUser });
}
