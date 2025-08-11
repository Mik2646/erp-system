'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Users, CreditCard, Wrench, BarChart } from 'lucide-react';
import clsx from 'clsx';
import { useSession } from 'next-auth/react';

const navItems = [
  { href: '/dashboard', label: 'หน้าหลัก', icon: Home, roles: ['ADMIN', 'TECHNICIAN', 'ACCOUNTANT', 'CUSTOMER_SERVICE'] },
  { href: '/customers', label: 'ลูกค้า', icon: Users, roles: ['ADMIN', 'CUSTOMER_SERVICE'] },
  { href: '/billing', label: 'ชำระเงิน', icon: CreditCard, roles: ['ADMIN', 'ACCOUNTANT'] },
  { href: '/field-service', label: 'ภาคสนาม', icon: Wrench, roles: ['ADMIN', 'TECHNICIAN'] },
  { href: '/analytics', label: 'วิเคราะห์', icon: BarChart, roles: ['ADMIN'] },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const userRole = session?.user?.role; // ย้ายขึ้นบนสุด

  console.log("🔁 useSession status:", status);
  console.log("🧑‍💻 session.user:", session?.user);
  console.log("✅ Role from session:", userRole);

  if (status === 'loading') {
    return (
      <nav className="fixed bottom-4 left-4 right-4 text-gray-400 flex justify-center z-50 md:hidden">
        <div className="text-sm">กำลังโหลดเมนู...</div>
      </nav>
    );
  }

  if (!userRole) {
    console.warn("⚠️ ไม่พบ role จาก session → ไม่แสดงเมนู");
    return null;
  }

  const filteredNav = navItems.filter((item) => item.roles.includes(userRole));

  return (
    <nav className="fixed bottom-4 left-4 right-4 bg-[#111827] text-white rounded-2xl shadow-xl flex justify-around py-3 z-50 md:hidden backdrop-blur-lg border border-gray-800">
      {filteredNav.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center text-[11px] text-gray-400 hover:text-cyan-400 transition-all"
          >
            <div
              className={clsx(
                'flex items-center justify-center w-9 h-9 rounded-full mb-1 transition-all',
                isActive ? 'bg-cyan-600 text-white shadow-md' : 'bg-transparent'
              )}
            >
              <Icon size={20} />
            </div>
            <span className={clsx(isActive ? 'text-cyan-400 font-semibold' : '')}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
