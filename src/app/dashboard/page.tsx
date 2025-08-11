import CriticalAlerts from "@/components/dashboard/CriticalAlerts";
import KPICards from "@/components/dashboard/KPICards";
import LiveProductionStatus from "@/components/dashboard/LiveProductionStatus";
import MachineStatus from "@/components/dashboard/MachineStatus";

const Dashboard = ({
  liveOrders = [],
  liveProduction = [],
  machines = [],
  notifications = [],
  currentTime = new Date(),
}) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">ศูนย์ควบคุมโรงงานหลังคาเมทัลชีท</h1>
          <p className="text-sm text-gray-600 mt-1">
            อัพเดทล่าสุด:{" "}
            {currentTime
              ? currentTime.toLocaleString("th-TH", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })
              : "ไม่สามารถแสดงเวลาได้"}
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
            รายงานสด
          </button>
          <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
            ส่งออกข้อมูล
          </button>
        </div>
      </div>

      <KPICards liveOrders={liveOrders} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LiveProductionStatus liveProduction={liveProduction} />
        <MachineStatus machines={machines} />
      </div>

      <CriticalAlerts notifications={notifications} />
    </div>
  );
};

export default Dashboard;
