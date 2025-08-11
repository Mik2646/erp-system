"use client";

import { 
  ShoppingCart, Package, Factory, Truck, Calculator, Brain,
  Home, Bell, Menu, X,
  ChevronRight, DollarSign, AlertTriangle,
  Layers, Wrench,
  Activity, CheckCircle, 
} from 'lucide-react';
import { useEffect, useState } from 'react';

// Your MetalRoofERP component code here...


const MetalRoofERP = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const notifications = [
    { 
      id: 1, 
      type: 'critical', 
      message: 'Coil เหล็กสี Galvalume GL 0.35mm เหลือ 1.2 ตัน (ต่ำกว่าขั้นต่ำ)', 
      time: '3 นาทีที่แล้ว'
    },
    { 
      id: 2, 
      type: 'warning', 
      message: 'สี Polyester สีแดง RAL3009 เหลือ 45 ลิตร (ขั้นต่ำ 50 ลิตร)', 
      time: '8 นาทีที่แล้ว'
    },
    { 
      id: 3, 
      type: 'info', 
      message: 'ออเดอร์ B2B ใหม่จาก บริษัท พีเค คอนสตรัคชั่น 2,500 ตร.ม.', 
      time: '12 นาทีที่แล้ว'
    }
  ];

  const products = [
    { 
      id: 'TR840-035', 
      name: 'หลังคา Trapezoid T7-840', 
      type: 'trapezoid',
      thickness: '0.35mm',
      effectiveWidth: 840,
      totalWidth: 900,
      colors: [
        { name: 'สีแดง', code: 'RAL3009', stock: 1250, price: 195 },
        { name: 'สีน้ำเงิน', code: 'RAL5002', stock: 890, price: 195 },
        { name: 'สีเขียว', code: 'RAL6005', stock: 650, price: 195 },
        { name: 'สีเทา', code: 'RAL7016', stock: 1100, price: 185 },
        { name: 'Galvalume', code: 'GL', stock: 2200, price: 165 }
      ],
      pricePerSqm: 195,
      weight: 5.2,
      minLength: 1.0,
      maxLength: 12.0
    },
    { 
      id: 'CR914-040', 
      name: 'หลังคา Corrugated IBR-914', 
      type: 'corrugated',
      thickness: '0.40mm',
      effectiveWidth: 914,
      totalWidth: 960,
      colors: [
        { name: 'สีแดง', code: 'RAL3009', stock: 780, price: 225 },
        { name: 'สีน้ำเงิน', code: 'RAL5002', stock: 560, price: 225 },
        { name: 'สีขาว', code: 'RAL9002', stock: 340, price: 235 },
        { name: 'Galvalume', code: 'GL', stock: 1500, price: 205 }
      ],
      pricePerSqm: 225,
      weight: 6.1,
      minLength: 1.5,
      maxLength: 12.0
    }
  ];

  const liveOrders = [
    {
      id: 'ORD-20250801-001',
      customer: 'บริษัท พีเค คอนสตรัคชั่น จำกัด',
      type: 'B2B',
      project: 'โครงการโรงงาน อ.บางพลี',
      orderDate: '2025-08-01 09:15',
      items: [
        { 
          product: 'TR840-035', 
          productName: 'Trapezoid T7-840 0.35mm',
          color: 'สีน้ำเงิน RAL5002', 
          length: 12.0, 
          quantity: 250, 
          sqm: 252.0,
          unitPrice: 195,
          totalPrice: 49140
        }
      ],
      subtotal: 49140,
      discount: 2457,
      vat: 3267.81,
      total: 49950.81,
      status: 'confirmed',
      urgency: 'normal',
      deliveryDate: '2025-08-05'
    },
    {
      id: 'ORD-20250801-002',
      customer: 'คุณสมชาย วงศ์ก่อสร้าง',
      type: 'B2C',
      project: 'บ้านพักส่วนตัว จ.นนทบุรี',
      orderDate: '2025-08-01 11:30',
      items: [
        { 
          product: 'CR914-040', 
          productName: 'Corrugated IBR-914 0.40mm',
          color: 'สีแดง RAL3009', 
          length: 8.5, 
          quantity: 28, 
          sqm: 21.95,
          unitPrice: 225,
          totalPrice: 4938.75
        }
      ],
      subtotal: 4938.75,
      discount: 0,
      vat: 345.71,
      total: 5284.46,
      status: 'pending',
      urgency: 'low',
      deliveryDate: '2025-08-03'
    }
  ];

  const liveProduction = [
    {
      id: 'WO-20250801-001',
      workOrder: 'WO-20250801-001',
      orderRef: 'ORD-20250801-001',
      product: 'Trapezoid T7-840 0.35mm สีน้ำเงิน',
      quantity: 250,
      length: 12.0,
      totalSqm: 252.0,
      status: 'in-progress',
      progress: 68,
      startTime: '2025-08-01 08:00',
      estimatedCompletion: '2025-08-01 16:30',
      machine: 'Roll Forming Line #1 (Trapezoid)',
      operator: 'สมศักดิ์ ชาญเครื่อง',
      currentSpeed: 12.5,
      targetSpeed: 15.0,
      downtime: 25,
      qualityChecks: {
        thickness: { target: 0.35, actual: 0.349, status: 'pass' },
        width: { target: 840, actual: 841, status: 'pass' },
        coating: { target: 'even', actual: 'even', status: 'pass' }
      },
      materialUsage: {
        coil: { used: 1.1, total: 1.6, unit: 'ตัน' },
        paint: { used: 18.2, total: 25.0, unit: 'ลิตร' }
      }
    }
  ];

  const machines = [
    {
      id: 'RF001',
      name: 'Roll Forming Line #1',
      type: 'Trapezoid & Corrugated',
      status: 'running',
      currentJob: 'WO-20250801-001',
      speed: 12.5,
      maxSpeed: 18.0,
      efficiency: 82.5,
      temperature: 45,
      vibration: 'normal',
      lastMaintenance: '2025-07-15',
      nextMaintenance: '2025-08-15',
      totalRunTime: 1247,
      downTimeToday: 25
    },
    {
      id: 'RF002',
      name: 'Roll Forming Line #2',
      type: 'Standing Seam',
      status: 'standby',
      currentJob: null,
      speed: 0,
      maxSpeed: 12.0,
      efficiency: 0,
      temperature: 28,
      vibration: 'normal',
      lastMaintenance: '2025-07-20',
      nextMaintenance: '2025-08-20',
      totalRunTime: 1156,
      downTimeToday: 0
    },
    {
      id: 'CTL001',
      name: 'Cut-to-Length Line',
      type: 'Universal Cutting',
      status: 'maintenance',
      currentJob: null,
      speed: 0,
      maxSpeed: 25.0,
      efficiency: 0,
      temperature: 25,
      vibration: 'normal',
      lastMaintenance: '2025-08-01',
      nextMaintenance: '2025-09-01',
      totalRunTime: 1089,
      downTimeToday: 480
    }
  ];

  const modules = [
    { id: 'dashboard', name: 'แดชบอร์ดสด', icon: Home, color: 'bg-blue-500' },
    { id: 'orders', name: 'ระบบออเดอร์', icon: ShoppingCart, color: 'bg-purple-500' },
    { id: 'inventory', name: 'คลังสินค้า', icon: Package, color: 'bg-green-500' },
    { id: 'production', name: 'ห้องควบคุมการผลิต', icon: Factory, color: 'bg-orange-500' },
    { id: 'accounting', name: 'ระบบบัญชี', icon: Calculator, color: 'bg-indigo-500' },
    { id: 'shipping', name: 'ระบบจัดส่ง', icon: Truck, color: 'bg-red-500' },
    { id: 'ai', name: 'AI ศูนย์ควบคุม', icon: Brain, color: 'bg-pink-500' }
  ];

  // Dashboard Component
  const Dashboard = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">ศูนย์ควบคุมโรงงานหลังคาเมทัลชีท</h1>
          <p className="text-sm text-gray-600 mt-1">
            อัพเดทล่าสุด: {currentTime.toLocaleString('th-TH', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric', 
              hour: '2-digit', 
              minute: '2-digit', 
              second: '2-digit' 
            })}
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

      {/* Real-time KPI Cards */}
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
              <p className="text-xl font-bold text-gray-900">2</p>
              <p className="text-xs text-blue-600">273.95 ตร.ม.</p>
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

      {/* Live Production Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
            {liveProduction.filter(p => p.status === 'in-progress').map(prod => (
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

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center mb-4">
            <Wrench className="h-5 w-5 text-purple-500 mr-2" />
            <h3 className="text-lg font-semibold">สถานะเครื่องจักร</h3>
          </div>
          
          <div className="space-y-4">
            {machines.map(machine => (
              <div key={machine.id} className={`border rounded-lg p-4 ${
                machine.status === 'running' ? 'bg-green-50 border-green-200' :
                machine.status === 'standby' ? 'bg-blue-50 border-blue-200' :
                'bg-red-50 border-red-200'
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className={`font-medium ${
                      machine.status === 'running' ? 'text-green-900' :
                      machine.status === 'standby' ? 'text-blue-900' :
                      'text-red-900'
                    }`}>
                      {machine.name}
                    </h4>
                    <p className={`text-sm ${
                      machine.status === 'running' ? 'text-green-700' :
                      machine.status === 'standby' ? 'text-blue-700' :
                      'text-red-700'
                    }`}>
                      {machine.type}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      machine.status === 'running' ? 'bg-green-500 text-white' :
                      machine.status === 'standby' ? 'bg-blue-500 text-white' :
                      'bg-red-500 text-white'
                    }`}>
                      {machine.status === 'running' ? 'ทำงาน' :
                       machine.status === 'standby' ? 'พร้อม' : 'บำรุงรักษา'}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-gray-600">ความเร็ว:</p>
                    <p className="font-medium">{machine.speed}/{machine.maxSpeed} ม./นาที</p>
                  </div>
                  <div>
                    <p className="text-gray-600">ประสิทธิภาพ:</p>
                    <p className="font-medium">{machine.efficiency}%</p>
                  </div>
                  <div>
                    <p className="text-gray-600">อุณหภูมิ:</p>
                    <p className="font-medium">{machine.temperature}°C</p>
                  </div>
                  <div>
                    <p className="text-gray-600">หยุดวันนี้:</p>
                    <p className="font-medium">{machine.downTimeToday} นาที</p>
                  </div>
                </div>

                {machine.status === 'running' && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>ประสิทธิภาพ</span>
                      <span>{machine.efficiency}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                        style={{width: `${machine.efficiency}%`}}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center mb-4">
          <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
          <h3 className="text-lg font-semibold">แจ้งเตือนวิกฤติ</h3>
        </div>
        
        <div className="space-y-3">
          {notifications.filter(n => n.type === 'critical' || n.type === 'warning').map(notification => (
            <div key={notification.id} className={`flex justify-between items-center p-4 rounded-lg border ${
              notification.type === 'critical' ? 'bg-red-50 border-red-200' : 'bg-yellow-50 border-yellow-200'
            }`}>
              <div>
                <p className={`font-medium ${
                  notification.type === 'critical' ? 'text-red-800' : 'text-yellow-800'
                }`}>
                  {notification.message}
                </p>
                <p className={`text-sm ${
                  notification.type === 'critical' ? 'text-red-600' : 'text-yellow-600'
                }`}>
                  {notification.time}
                </p>
              </div>
              <button className={`px-4 py-2 rounded text-sm font-medium ${
                notification.type === 'critical' ? 
                'bg-red-500 text-white hover:bg-red-600' : 
                'bg-yellow-500 text-white hover:bg-yellow-600'
              }`}>
                แก้ไข
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Orders Module
  const OrdersModule = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const calculatePrice = (product, color, length, quantity, customerType) => {
      const productData = products.find(p => p.id === product);
      if (!productData) return null;
      
      const colorData = productData.colors.find(c => c.name === color);
      if (!colorData) return null;
      
      const sqm = (productData.effectiveWidth / 1000) * parseFloat(length) * parseInt(quantity);
      const subtotal = sqm * colorData.price;
      const discount = customerType === 'B2B' ? subtotal * 0.05 : 0;
      const afterDiscount = subtotal - discount;
      const vat = afterDiscount * 0.07;
      
      return {
        sqm: sqm.toFixed(2),
        subtotal: subtotal.toFixed(2),
        discount: discount.toFixed(2),
        vat: vat.toFixed(2),
        total: (afterDiscount + vat).toFixed(2)
      };
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">ระบบจัดการออเดอร์</h1>
          <div className="flex space-x-2">
            <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
              + ออเดอร์ใหม่
            </button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
              เครื่องคำนวณราคา
            </button>
          </div>
        </div>

        {/* Live Orders List */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">ออเดอร์วันนี้</h3>
            <div className="flex space-x-2">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-xs">ด่วนมาก</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs">ยืนยันแล้ว</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            {liveOrders.map(order => (
              <div key={order.id} className={`border-l-4 rounded-lg p-4 bg-gray-50 ${
                order.urgency === 'high' ? 'border-red-500' :
                order.urgency === 'normal' ? 'border-yellow-500' :
                'border-green-500'
              }`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{order.id}</h4>
                    <p className="text-gray-600">{order.customer}</p>
                    <p className="text-sm text-gray-500">{order.project}</p>
                    <p className="text-xs text-gray-500">สั่งเมื่อ: {order.orderDate}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      order.type === 'B2B' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {order.type}
                    </span>
                    <p className="text-lg font-bold text-gray-900 mt-1">฿{order.total.toLocaleString()}</p>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                      'bg-yellow-100 text-yellow-600'
                    }`}>
                      {order.status === 'confirmed' ? 'ยืนยันแล้ว' : 'รอยืนยัน'}
                    </span>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg p-3 mb-3">
                  <h5 className="font-medium mb-2">รายการสินค้า:</h5>
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <span>{item.productName} {item.color} × {item.length}ม.</span>
                      <div className="text-right">
                        <span className="font-medium">{item.quantity} แผ่น</span>
                        <span className="text-gray-500 ml-2">({item.sqm} ตร.ม.)</span>
                      </div>
                    </div>
                  ))}
                  
                  <div className="border-t border-gray-200 mt-2 pt-2 text-sm">
                    <div className="flex justify-between">
                      <span>ยอดรวม:</span>
                      <span>฿{order.subtotal.toLocaleString()}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>ส่วนลด {order.type}:</span>
                        <span>-฿{order.discount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>VAT 7%:</span>
                      <span>฿{order.vat.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-bold border-t pt-1">
                      <span>รวมทั้งสิ้น:</span>
                      <span>฿{order.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    <span>กำหนดส่ง: {order.deliveryDate}</span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-purple-500 text-white px-3 py-1 rounded text-sm hover:bg-purple-600 transition-colors">
                      ดูรายละเอียด
                    </button>
                    {order.status === 'pending' && (
                      <button className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors">
                        ยืนยันออเดอร์
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <ShoppingCart className="h-8 w-8 text-purple-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">ออเดอร์วันนี้</p>
                <p className="text-xl font-bold">{liveOrders.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <Layers className="h-8 w-8 text-blue-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">พื้นที่รวม</p>
                <p className="text-xl font-bold">
                  {liveOrders.reduce((sum, order) => 
                    sum + order.items.reduce((itemSum, item) => itemSum + item.sqm, 0), 0
                  ).toFixed(1)} ตร.ม.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">มูลค่ารวม</p>
                <p className="text-xl font-bold">
                  ฿{liveOrders.reduce((sum, order) => sum + order.total, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">ยืนยันแล้ว</p>
                <p className="text-xl font-bold">
                  {liveOrders.filter(o => o.status === 'confirmed').length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderActiveModule = () => {
    switch(activeModule) {
      case 'dashboard': return <Dashboard />;
      case 'orders': return <OrdersModule />;
      case 'inventory': return (
        <div className="p-6 text-center">
          <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600">ระบบคลังสินค้า</h3>
          <p className="text-gray-500">กำลังพัฒนา - เร็วๆ นี้</p>
        </div>
      );
      case 'production': return (
        <div className="p-6 text-center">
          <Factory className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600">ห้องควบคุมการผลิต</h3>
          <p className="text-gray-500">กำลังพัฒนา - เร็วๆ นี้</p>
        </div>
      );
      case 'accounting': return (
        <div className="p-6 text-center">
          <Calculator className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600">ระบบบัญชี</h3>
          <p className="text-gray-500">กำลังพัฒนา - เร็วๆ นี้</p>
        </div>
      );
      case 'shipping': return (
        <div className="p-6 text-center">
          <Truck className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600">ระบบจัดส่ง</h3>
          <p className="text-gray-500">กำลังพัฒนา - เร็วๆ นี้</p>
        </div>
      );
      case 'ai': return (
        <div className="p-6 text-center">
          <Brain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600">AI ศูนย์ควบคุม</h3>
          <p className="text-gray-500">กำลังพัฒนา - เร็วๆ นี้</p>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-16'} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center">
            {sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold text-gray-900">S.charoen Pro ERP</h1>
                <p className="text-sm text-gray-600">โรงงานหลังคาเมทัลชีท</p>
                <p className="text-xs text-blue-600 mt-1 flex items-center">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-1"></div>
                  LIVE SYSTEM
                </p>
              </div>
            )}
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {modules.map(module => {
            const Icon = module.icon;
            return (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                  activeModule === module.id 
                    ? `${module.color} text-white shadow-lg` 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-5 w-5" />
                {sidebarOpen && (
                  <>
                    <span className="ml-3 font-medium">{module.name}</span>
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {sidebarOpen && (
          <div className="p-4 border-t border-gray-200">
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="flex items-center mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                <span className="text-sm font-medium text-green-800">ระบบออนไลน์</span>
              </div>
              <p className="text-xs text-green-600">เครื่องจักร: 2/3 ทำงาน</p>
              <p className="text-xs text-green-600">ออเดอร์วันนี้: {liveOrders.length} รายการ</p>
              <p className="text-xs text-green-600">ผลผลิต: 171.6 ตร.ม.</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Enhanced Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {modules.find(m => m.id === activeModule)?.name}
              </h2>
              {activeModule === 'dashboard' && (
                <div className="flex items-center text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                  <span>อัพเดทสด ทุก 5 วินาที</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                  <Bell className="h-5 w-5 text-gray-600" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                      {notifications.length}
                    </span>
                  )}
                </button>
              </div>

              {/* Quick Actions */}
              <div className="flex space-x-2">
                <button className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm">
                  ส่งออกรายงาน
                </button>
                <button className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm">
                  ดูยอดขาย
                </button>
              </div>

              {/* User Menu */}
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">ผจ</span>
                </div>
                <div className="ml-2">
                  <p className="text-sm font-medium text-gray-900">ผู้จัดการโรงงาน</p>
                  <p className="text-xs text-gray-600">กะกลางวัน 08:00-17:00</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderActiveModule()}
        </main>
      </div>

      {/* Floating Quick Stats */}
      <div className="fixed bottom-6 right-6 space-y-2">
        <div className="bg-white rounded-lg shadow-lg p-3 border border-gray-200">
          <div className="flex items-center space-x-2">
            <Activity className="h-4 w-4 text-green-500" />
            <span className="text-sm font-medium">ผลผลิตวันนี้</span>
          </div>
          <p className="text-lg font-bold text-gray-900">171.6 ตร.ม.</p>
          <p className="text-xs text-gray-600">เป้าหมาย: 240 ตร.ม.</p>
          <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
            <div className="bg-green-500 h-1 rounded-full" style={{width: '71.5%'}}></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-3 border border-gray-200">
          <div className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium">ยอดขายวันนี้</span>
          </div>
          <p className="text-lg font-bold text-gray-900">฿55,235</p>
          <p className="text-xs text-green-600">+8.2% จากเมื่อวาน</p>
        </div>
      </div>
    </div>
  );
};

export default MetalRoofERP;