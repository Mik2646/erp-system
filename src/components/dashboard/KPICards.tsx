import { DollarSign, ShoppingCart, Factory, Wrench, AlertTriangle } from 'lucide-react';

const KPICards = ({ liveOrders }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-600">ยอดขายวันนี้</p>
            <p className="text-xl font-bold text-gray-900">฿108,772</p>
            <p className="text-xs text-green-600">+12.3% จากเมื่อวาน</p>
          </div>
          <div className="p-2 bg-green-100 rounded-full">
            <DollarSign className="h-4 w-4 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-600">ออเดอร์วันนี้</p>
            <p className="text-xl font-bold text-gray-900">{liveOrders.length}</p>
            <p className="text-xs text-blue-600">
              {liveOrders.reduce((sum, order) => 
                sum + order.items.reduce((itemSum, item) => itemSum + item.sqm, 0), 0
              ).toFixed(1)} ตร.ม.
            </p>
          </div>
          <div className="p-2 bg-blue-100 rounded-full">
            <ShoppingCart className="h-4 w-4 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-600">กำลังผลิต</p>
            <p className="text-xl font-bold text-gray-900">252 ตร.ม.</p>
            <p className="text-xs text-orange-600">เสร็จ 68%</p>
          </div>
          <div className="p-2 bg-orange-100 rounded-full">
            <Factory className="h-4 w-4 text-orange-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-600">เครื่องจักรพร้อม</p>
            <p className="text-xl font-bold text-gray-900">2/3</p>
            <p className="text-xs text-red-600">1 บำรุงรักษา</p>
          </div>
          <div className="p-2 bg-purple-100 rounded-full">
            <Wrench className="h-4 w-4 text-purple-600" />
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-600">วัตถุดิบวิกฤติ</p>
            <p className="text-xl font-bold text-red-600">2</p>
            <p className="text-xs text-red-600">ต้องสั่งซื้อ</p>
          </div>
          <div className="p-2 bg-red-100 rounded-full">
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KPICards;