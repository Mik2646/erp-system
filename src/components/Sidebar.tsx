'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight } from 'lucide-react';

type Module = {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  href: string; // ✅ ทำให้ href เป็น required เพื่อป้องกันปัญหา
};

type LiveOrder = {
  id: string;
  status: string;
};

type SidebarProps = {
  sidebarOpen?: boolean;
  setSidebarOpen?: (open: boolean) => void;
  activeModule?: string;
  setActiveModule?: (id: string) => void;
  modules: Module[];
  liveOrders?: LiveOrder[];
};


const Sidebar: React.FC<SidebarProps> = ({
  sidebarOpen = false,
  setSidebarOpen = () => {},
  modules = [],
  liveOrders = [],
}) => {
  const pathname = usePathname();

  return (
    <div
      className={`${
        sidebarOpen ? 'w-72' : 'w-16'
      } bg-white shadow-lg transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          {sidebarOpen && (
            <div>
              <h1 className="text-xl font-bold text-gray-900">S.charoen Pro ERP</h1>
              <p className="text-sm text-gray-600">โรงงานหลังคาเมทัลชีท</p>
              <div className="text-xs text-blue-600 mt-1 flex items-center">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-1" />
                <span>LIVE SYSTEM</span>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle Sidebar"
          >
            {sidebarOpen ? (
              <X className="h-5 w-5 text-gray-500" />
            ) : (
              <Menu className="h-5 w-5 text-gray-500" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {modules.map((module) => {
          const Icon = module.icon;
          const isActive = pathname === module.href;

          return (
            <Link
              key={module.id}
              href={module.href}
              className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                isActive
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
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {sidebarOpen && (
        <div className="p-4 border-t border-gray-200">
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-center mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
              <span className="text-sm font-medium text-green-800">ระบบออนไลน์</span>
            </div>
            <p className="text-xs text-green-600">เครื่องจักร: 2/3 ทำงาน</p>
            <p className="text-xs text-green-600">
              ออเดอร์วันนี้: {liveOrders.length} รายการ
            </p>
            <p className="text-xs text-green-600">ผลผลิต: 171.6 ตร.ม.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
