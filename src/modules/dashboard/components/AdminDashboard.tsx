// SmartVillageDashboard.tsx
"use client";

import React, { useEffect, useState } from "react";
import { fetchDashboardData } from "../lib/fetchDashboardData";
import { getVillages } from "@/lib/getVillages";
import StatCard from "./StatCard";
import BandwidthChart from "./BandwidthChart";
import SensorStatus from "./SensorStatus";
import CameraFeed from "./CameraFeed";
import EnvironmentalData from "./EnvironmentalData";

interface Props {
  villageId: number;
}

export default function AdminDashboard({ villageId }: Props) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any>(null);
  const [villages, setVillages] = useState<{ id: number; name: string }[]>([]);
  const [selectedId, setSelectedId] = useState<number>(villageId);

  useEffect(() => {
    getVillages().then(setVillages);
  }, []);

  useEffect(() => {
    fetchDashboardData(selectedId).then(setData);
  }, [selectedId]);

  if (!data) return <div className="text-white text-center mt-10">กำลังโหลดข้อมูล...</div>;

  return (
    <div className="p-4 md:p-6 text-white font-prompt">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold">
          Smart Village Dashboard - {" "}
          <span className="text-cyan-400">{data.villageName}</span>
        </h1>
        <select
          className="bg-gray-800 text-white rounded px-3 py-2 border border-cyan-500 focus:outline-none focus:ring focus:ring-cyan-300"
          value={selectedId}
          onChange={(e) => setSelectedId(Number(e.target.value))}
        >
          {villages.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>
      </div>

     {/* Stat Cards Section */}
<div className="overflow-x-auto pb-2">
  <div className="flex gap-4 min-w-full md:grid md:grid-cols-3 md:gap-4 md:overflow-visible">
    <div className="min-w-[250px] shrink-0 md:min-w-0">
      <StatCard
        icon="wifi"
        title="Internet Traffic"
        value={`${data.traffic} Mbps`}
        subtitle="จำนวนพรากการใช้งานปัจจุบัน"
      />
    </div>
    <div className="min-w-[250px] shrink-0 md:min-w-0">
      <StatCard
        icon="users"
        title="ประชากรหมู่บ้าน"
        value={`${data.users} คน`}
        subtitle="จำนวนประชากรทั้งหมด"
      />
    </div>
    <div className="min-w-[250px] shrink-0 md:min-w-0">
      <StatCard
        icon="shield"
        title="ระบบปลอดภัย"
        value="✓"
        subtitle="ระบบป้องกันทำงานปกติ"
      />
    </div>
  </div>
</div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="md:col-span-2">
          <BandwidthChart data={data.bandwidth} />
        </div>
        <SensorStatus statuses={data.sensors} />
      </div>

      <div className="mt-6">
        <CameraFeed src={data.cameraImage} temperature={data.cameraTemp} />
      </div>

      <div className="mt-6">
        <EnvironmentalData
          temperature={data.env.temp}
          humidity={data.env.humidity}
          pm25={data.env.pm25}
          quality={data.env.quality}
        />
      </div>
    </div>
  );
}
