import { Home, ShoppingCart, Package, Factory, Calculator, Truck, Brain } from 'lucide-react';

export const modules = [
  { id: 'dashboard', name: 'แดชบอร์ดสด', icon: Home, color: 'bg-blue-500', href: '/dashboard' },
  { id: 'orders', name: 'ระบบออเดอร์', icon: ShoppingCart, color: 'bg-purple-500', href: '/orders' },
  { id: 'inventory', name: 'คลังสินค้า', icon: Package, color: 'bg-green-500', href: '/inventory' },
  { id: 'production', name: 'ห้องควบคุมการผลิต', icon: Factory, color: 'bg-orange-500', href: '/production' },
  { id: 'accounting', name: 'ระบบบัญชี', icon: Calculator, color: 'bg-indigo-500', href: '/accounting' },
  { id: 'shipping', name: 'ระบบจัดส่ง', icon: Truck, color: 'bg-red-500', href: '/shipping' },
  { id: 'ai', name: 'AI ศูนย์ควบคุม', icon: Brain, color: 'bg-pink-500', href: '/ai' }
];

export const notifications = [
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

export const products = [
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

export const liveOrders = [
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

export const liveProduction = [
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

export const machines = [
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