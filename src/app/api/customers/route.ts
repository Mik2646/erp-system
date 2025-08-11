// app/api/customers/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET: /api/customers
export async function GET() {
  try {
    const customers = await prisma.customer.findMany({
      include: { createdBy: true }
    });
    return NextResponse.json(customers);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
  }
}

// POST: /api/customers
export async function POST(req: Request) {
  try {
    const data = await req.json();
    const newCustomer = await prisma.customer.create({
      data,
    });
    return NextResponse.json(newCustomer);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create customer' }, { status: 500 });
  }
}
