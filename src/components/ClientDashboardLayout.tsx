'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Package, ShoppingCart, Factory, Calculator, Truck, Brain, LayoutDashboard } from 'lucide-react';
import { notifications } from 'data/mockData';
import { ReactNode } from 'react';

// ✅ แบบใหม่: กำหนด type ให้ตรงกับการใช้งานจริง
type ClientDashboardLayoutProps = {
  children: ReactNode;
};

const modules = [
  { id: 'dashboard', name: 'แดชบอร์ดสด', icon: LayoutDashboard, color: 'bg-blue-500', href: '/dashboard' },
  { id: 'orders', name: 'ระบบออเดอร์', icon: ShoppingCart, color: 'bg-purple-500', href: '/orders' },
  { id: 'inventory', name: 'คลังสินค้า', icon: Package, color: 'bg-green-500', href: '/inventory' },
  { id: 'production', name: 'ห้องควบคุมการผลิต', icon: Factory, color: 'bg-orange-500', href: '/production' },
  { id: 'accounting', name: 'ระบบบัญชี', icon: Calculator, color: 'bg-indigo-500', href: '/accounting' },
  { id: 'shipping', name: 'ระบบจัดส่ง', icon: Truck, color: 'bg-red-500', href: '/shipping' },
  { id: 'ai', name: 'AI ศูนย์ควบคุม', icon: Brain, color: 'bg-pink-500', href: '/ai' },
];

export default function ClientDashboardLayout({ children }: ClientDashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeModule, setActiveModule] = useState('dashboard');

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        modules={modules}
        liveOrders={[]}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        <Header activeModule={activeModule} modules={modules} notifications={notifications} />
        <main className="flex-1 p-6 overflow-auto bg-gray-50">{children}</main>
      </div>
    </div>
  );
}
