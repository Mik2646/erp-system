// components/dashboard/Header.tsx
'use client';

import { Bell } from 'lucide-react';
import React from 'react';
import Image from 'next/image';

type Module = {
    id: string;
    name: string;
};

type HeaderProps = {
    activeModule: string;
    modules: Module[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    notifications: any[]; // ใส่ type ชัดเจนได้ถ้ามีโครงสร้าง
};

const Header: React.FC<HeaderProps> = ({ activeModule, modules, notifications }) => {
    return (
        <header className="bg-white shadow-sm border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <h2 className="text-xl font-semibold text-gray-900">
                        {modules.find(m => m.id === activeModule)?.name ?? 'ไม่พบโมดูล'}
                    </h2>
                    {activeModule === 'dashboard' && (
                        <div className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                            <span>อัพเดทสด ทุก 5 วินาที</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center space-x-4">
                    {/* 🔔 Notifications */}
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

                    {/* ⚡ Actions */}
                    <div className="flex space-x-2">
                        <button className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 text-sm">
                            ส่งออกรายงาน
                        </button>
                        <button className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 text-sm">
                            ดูยอดขาย
                        </button>
                    </div>

                    {/* 👤 User */}
                    <div className="flex items-center space-x-3">
                        {/* Avatar รูปภาพ */}
                        <div className="w-10 h-10 rounded-full border-2 border-blue-500 overflow-hidden relative">
                            <Image
                                src="https://scontent.fkkc1-1.fna.fbcdn.net/v/t39.30808-6/482807655_1985203121971361_780616438812779898_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=cxjlG63BsM8Q7kNvwHwt5iS&_nc_oc=Adk7BqVUg3E1iAOmmmZNeeOq2S4XO5AIP8BTkACjfKePaqaaRakt8oDLPxC2kmorfNs&_nc_zt=23&_nc_ht=scontent.fkkc1-1.fna&_nc_gid=mF01f3OKF0AmnVhkpjrFpw&oh=00_AfUWRjJMEZ4iPsSAq3n5tpLYDDR2QldB0w6GDEftrRUYGQ&oe=68992261" // ✅ ใส่ path รูปภาพของคุณที่อยู่ใน public/
                                alt="ผู้จัดการโรงงาน"
                                layout="fill"
                                objectFit="cover"
                                sizes="40px"
                                priority // 👉 preload สำหรับ performance ถ้าจำเป็น
                            />
                        </div>

                        {/* ข้อมูลผู้ใช้ */}
                        <div className="flex flex-col">
                            <p className="text-sm font-medium text-gray-900">Administrator</p>
                            <p className="text-xs text-gray-600">อัครชัย วารีรัตน์</p>
                        </div>
                    </div>

                </div>
            </div>
        </header>
    );
};

export default Header;
