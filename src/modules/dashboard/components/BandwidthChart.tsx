"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useEffect, useState } from "react";

interface BandwidthChartProps {
  data: number[];
}

export default function BandwidthChart({ data }: BandwidthChartProps) {
  const [chartData, setChartData] = useState<{ time: string; value: number }[]>([]);

  useEffect(() => {
    const now = new Date();
    const newData = data.map((val, i) => {
      const time = new Date(now.getTime() - (data.length - i) * 1000);
      return {
        time: time.toLocaleTimeString("th-TH", { hour12: false }),
        value: val,
      };
    });
    setChartData(newData);
  }, [data]);

  return (
    <div className="bg-[#0d1b2a] text-white p-4 rounded-2xl shadow-xl">
      <h2 className="text-md font-semibold mb-2">การใช้งานแบนด์วิธ (Mbps)</h2>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={chartData}>
          <CartesianGrid stroke="#334" strokeDasharray="3 3" />
          <XAxis dataKey="time" stroke="#aaa" />
          <YAxis stroke="#aaa" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#00d1ff"
            strokeWidth={2.5}
            dot={{ r: 3 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
