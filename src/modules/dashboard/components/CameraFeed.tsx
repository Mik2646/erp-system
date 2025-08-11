"use client";
import React from "react";
import Image from "next/image";

interface CameraFeedProps {
  src: string;
  temperature: number;
}

export default function CameraFeed({ src, temperature }: CameraFeedProps) {
  return (
    <div className="bg-white text-black p-4 rounded shadow">
      <h2 className="text-lg font-bold mb-2">กล้อง AI</h2>
      <Image src={src} alt="Camera Feed" width={400} height={250} className="rounded" />
      <p className="mt-2 text-sm">อุณหภูมิจากกล้อง: {temperature}°C</p>
    </div>
  );
}
