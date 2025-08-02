import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';


export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    if (!body.name || !body.email || !body.citationId || !body.title) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    const existing = await User.findOne({ citationId: body.citationId, email: body.email });

    if (existing) {
      return NextResponse.json({ message: 'Already subscribed' }, { status: 400 });
    }

    const user = await User.create(body);
    return NextResponse.json(user, { status: 201 });

  } catch (err) {
    console.error('Subscription error:', err);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const users = await User.find();
    return NextResponse.json(users, { status: 200 });
  } catch (err) {
    console.error('GET users error:', err);
    return NextResponse.json({ message: 'Failed to load users' }, { status: 500 });
  }
}
