import './globals.css';
import { ReactNode } from 'react';
import Providers from './providers';
import { Toaster } from 'react-hot-toast'; // ✅ เพิ่มบรรทัดนี้
import ClientDashboardLayout from '@/components/ClientDashboardLayout';




export const metadata = {
  title: 'S.charoen Pro ERP',
  description: 'S.charoen Pro ERP',
  keywords: 'S.charoen Pro ERP',
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link
          rel="apple-touch-startup-image"
          href="/apple-splash/apple-splash-1125x2436.png"
          media="(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)"
        />
      </head>
      <body className="bg-dark text-white font-prompt overscroll-none overflow-x-hidden">
        <Providers>
          
         <ClientDashboardLayout>
         
          {children}
         
          </ClientDashboardLayout>
          <Toaster // ✅ ใส่ Toaster ไว้ใน body
            position="top-center"
            toastOptions={{
              style: {
                background: '#1f2937',
                color: '#fff',
                border: '1px solid #06b6d4',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
