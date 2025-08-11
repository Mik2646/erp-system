import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const villages = await prisma.village.findMany({
    select: { id: true, name: true },
  });
  return NextResponse.json(villages);
}
