// /modules/dashboard/components/TechnicianDashboard.tsx
"use client";
import React from "react";

interface Props {
  villageId: number;
}

export default function TechnicianDashboard({ villageId }: Props) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">แดชบอร์ดช่างภาคสนาม</h1>
      <p>หมู่บ้าน ID: {villageId}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="bg-white p-4 shadow rounded">🛠 งานภาคสนามวันนี้</div>
        <div className="bg-white p-4 shadow rounded">📶 สถานะอุปกรณ์</div>
        <div className="bg-white p-4 shadow rounded">📊 ค่าที่ผิดปกติจากเซนเซอร์</div>
        <div className="bg-white p-4 shadow rounded">📍 ตำแหน่งงานภาคสนาม</div>
      </div>
    </div>
  );
}
