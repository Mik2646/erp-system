import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const ALLOWED_ORIGIN = 'http://localhost:3000'; // หรือเป็นเครื่องไอพีคุณเอง

export async function GET(req: NextRequest) {
  const origin = req.headers.get('origin');
  if (origin && origin !== ALLOWED_ORIGIN) {
    return NextResponse.json({ error: 'Not allowed by CORS' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const villageId = Number(searchParams.get('villageId'));

  if (!villageId) {
    return NextResponse.json({ error: 'villageId required' }, { status: 400 });
  }

  try {
    const village = await prisma.village.findUnique({
      where: { id: villageId },
      include: {
        users: true,
        sensors: true,
      },
    });

    if (!village) {
      return NextResponse.json({ error: 'Village not found' }, { status: 404 });
    }

    const traffic = Math.floor(Math.random() * 1000);
    const bandwidth = [0.6, 0.9, 1.1, 0.7, 1.4, 1.2];

    const sensors = {
      tempHigh: village.sensors.some(s => s.type === 'TEMPERATURE' && s.value > 37),
      flood: village.sensors.some(s => s.type === 'WATER_LEVEL' && s.value > 100),
      fire: false,
      correct: true,
    };

    const cameraImage = '/camera.jpg';
    const cameraTemp = village.sensors.find(s => s.type === 'TEMPERATURE')?.value || 36.5;

    const humidity = village.sensors.find(s => s.type === 'HUMIDITY')?.value || 50;
    const pm25 = village.sensors.find(s => s.type === 'AIR_QUALITY')?.value || 12;

    const env = {
      temp: cameraTemp,
      humidity,
      pm25,
      quality: pm25 <= 25 ? 'ดี' : 'ไม่ดี',
    };

    return NextResponse.json({
      traffic,
      users: village.users.length,
      bandwidth,
      sensors,
      cameraImage,
      cameraTemp,
      env,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
