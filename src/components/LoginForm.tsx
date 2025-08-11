'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { toast } from 'react-hot-toast';
import Image from 'next/image';
import { useRouter } from 'next/navigation'; // ✅ ใช้อันนี้แทน next/router

export default function LoginForm() {
  const router = useRouter(); // ✅ ใช้ hook
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // ✅ loading state

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); // เริ่มโหลด

    const res = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    setLoading(false); // หยุดโหลด

    if (res?.ok) {
      toast.success('เข้าสู่ระบบสำเร็จ');
      router.push('/dashboard');
    } else {
      toast.error('เข้าสู่ระบบไม่สำเร็จ');
    }
  };

  return (
    <div className="max-w-md w-full p-6 rounded-2xl bg-[#0f172a] border border-cyan-500/30 shadow-[0_0_30px_rgba(0,255,255,0.3)]">
      <div className="text-center mb-6">
        <Image src="/logo.png" alt="logo" width={150} height={150} className="mx-auto mb-2" />
        <h1 className="text-2xl font-bold text-white">
          เข้าสู่ระบบ <span className="text-cyan-400">Tech Sparks</span>
        </h1>
        <p className="text-sm text-gray-400">สำหรับเจ้าหน้าที่และผู้ดูแลระบบ</p>
      </div>
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="อีเมล"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-md bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none"
        />
        <input
          type="password"
          placeholder="รหัสผ่าน"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 rounded-md bg-gray-900 text-white border border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none"
        />
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold rounded-md shadow-lg hover:opacity-90 transition"
          disabled={loading}
        >
          {loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
        </button>
      </form>
    </div>
  );
}
