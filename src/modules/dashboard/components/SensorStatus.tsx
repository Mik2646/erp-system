"use client";
import React from "react";

interface SensorStatusProps {
  statuses: {
    tempHigh: boolean;
    flood: boolean;
    fire: boolean;
    correct: boolean;
  };
}

export default function SensorStatus({ statuses }: SensorStatusProps) {
  return (
    <div className="bg-white text-black p-4 rounded shadow">
      <h2 className="text-lg font-bold mb-2">สถานะเซ็นเซอร์</h2>
      <ul className="space-y-1">
        <li>🔥 ไฟไหม้: {statuses.fire ? "🚨 ตรวจพบ" : "✅ ปกติ"}</li>
        <li>🌊 น้ำท่วม: {statuses.flood ? "🚨 ตรวจพบ" : "✅ ปกติ"}</li>
        <li>🌡️ อุณหภูมิสูง: {statuses.tempHigh ? "🚨 สูงผิดปกติ" : "✅ ปกติ"}</li>
        <li>✅ ความถูกต้อง: {statuses.correct ? "✔️" : "❌"}</li>
      </ul>
    </div>
  );
}
