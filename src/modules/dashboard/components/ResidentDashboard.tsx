// /modules/dashboard/components/ResidentDashboard.tsx
"use client";
import React from "react";

interface Props {
  villageId: number;
}

export default function ResidentDashboard({ villageId }: Props) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">แดชบอร์ดลูกบ้าน</h1>
      <p>หมู่บ้าน ID: {villageId}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="bg-white p-4 shadow rounded">📡 สถานะอินเทอร์เน็ต</div>
        <div className="bg-white p-4 shadow rounded">💰 ค่าใช้จ่าย & การชำระเงิน</div>
        <div className="bg-white p-4 shadow rounded">⚠️ การแจ้งเตือนจากระบบ AI</div>
        <div className="bg-white p-4 shadow rounded">🛠 การแจ้งปัญหาล่าสุด</div>
      </div>
    </div>
  );
}