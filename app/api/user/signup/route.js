
import dbConnect from '@/lib/mongodb';
import AuthUser from '@/models/AuthUser';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    await dbConnect();
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ 
        message: 'Name, email, and password are required' 
      }, { status: 400 });
    }

   
    if (password.length < 6) {
      return NextResponse.json({ 
        message: 'Password must be at least 6 characters long' 
      }, { status: 400 });
    }

    const existingUser = await AuthUser.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ 
        message: 'Email already exists' 
      }, { status: 409 });
    }

    const newUser = new AuthUser({ name, email, password });
    await newUser.save();

    return NextResponse.json({ 
      message: 'Account created successfully' 
    }, { status: 201 });
  } catch (error) {
    console.error('User signup error:', error);
    return NextResponse.json({ 
      message: 'Internal server error' 
    }, { status: 500 });
  }
}