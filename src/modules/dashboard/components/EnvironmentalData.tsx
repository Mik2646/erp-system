// src/modules/dashboard/components/EnvironmentalData.tsx
import React from "react";

interface Props {
  temperature: number;
  humidity: number;
  pm25: number;
  quality: string;
}

export default function EnvironmentalData({ temperature, humidity, pm25, quality }: Props) {
  return (
    <div className="bg-[#0f172a] p-4 rounded-xl shadow-lg border border-cyan-500/30">
      <h2 className="text-lg font-semibold mb-2">Environmental Data</h2>
      <div className="text-sm text-gray-300 space-y-1">
        <p>🌡️ อุณหภูมิ: {temperature}°C</p>
        <p>💧 ความชื้น: {humidity}%</p>
        <p>🌫️ PM2.5: {pm25} µg/m³</p>
        <p>คุณภาพอากาศ: <span className="text-cyan-400">{quality}</span></p>
      </div>
    </div>
  );
}
