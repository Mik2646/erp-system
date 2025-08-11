import { Activity } from 'lucide-react';

const LiveProductionStatus = ({ liveProduction = [] }) => {
  const activeProductions = liveProduction.filter(p => p.status === 'in-progress');

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center mb-4">
        <Activity className="h-5 w-5 text-orange-500 mr-2" />
        <h3 className="text-lg font-semibold">สถานะการผลิตสด</h3>
        <div className="ml-auto flex items-center">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
          <span className="text-xs text-green-600">LIVE</span>
        </div>
      </div>

      <div className="space-y-4">
        {activeProductions.length === 0 && (
          <div className="text-center text-sm text-gray-500">
            ไม่มีรายการผลิตสดในขณะนี้
          </div>
        )}

        {activeProductions.map(prod => (
          <div key={prod.id} className="border border-gray-200 rounded-lg p-4 bg-blue-50">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-medium text-blue-900">{prod.workOrder}</h4>
                <p className="text-sm text-blue-700">{prod.product}</p>
                <p className="text-xs text-blue-600">
                  {prod.quantity} แผ่น × {prod.length}ม. = {prod.totalSqm} ตร.ม.
                </p>
                <p className="text-xs text-blue-600">ผู้ปฏิบัติงาน: {prod.operator}</p>
              </div>
              <div className="text-right">
                <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs">
                  กำลังผลิต
                </span>
                <p className="text-sm font-semibold text-blue-900 mt-1">{prod.progress}%</p>
              </div>
            </div>

            <div className="mb-3">
              <div className="flex justify-between text-xs text-blue-700 mb-1">
                <span>ความคืบหน้า</span>
                <span>ความเร็ว: {prod.currentSpeed}/{prod.targetSpeed} ม./นาที</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000" 
                  style={{width: `${prod.progress}%`}}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-blue-600">วัตถุดิบใช้แล้ว:</p>
                <p className="font-medium">Coil: {prod.materialUsage.coil.used}/{prod.materialUsage.coil.total} ตัน</p>
                <p className="font-medium">สี: {prod.materialUsage.paint.used}/{prod.materialUsage.paint.total} ลิตร</p>
              </div>
              <div>
                <p className="text-blue-600">คุณภาพ:</p>
                <p className="font-medium text-green-600">✓ ความหนา: {prod.qualityChecks.thickness.actual}mm</p>
                <p className="font-medium text-green-600">✓ ความกว้าง: {prod.qualityChecks.width.actual}mm</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveProductionStatus;
