import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json(null, { status: 204 });


  response.cookies.set({
    name: 'auth',
    value: '',
    path: '/',
    maxAge: 0,
  });

  return response;
}
