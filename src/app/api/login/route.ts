import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    if (username === 'admin' && password === '1234') {
      const response = NextResponse.json({ message: 'Logged in' }, { status: 200 });

      
      response.cookies.set({
        name: 'auth',
        value: 'token123',
        httpOnly: true,
        path: '/',
        maxAge: 60 * 60 * 24, 
      });

      return response;
    } else {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
