/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // รองรับไฟล์ทั้งหมดใน src
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00e0ff", // สีปุ่ม, ข้อความเรืองแสง
      
      },
      fontFamily: {
        prompt: ['Prompt', 'sans-serif'], // ฟอนต์แบบโมเดิร์น
      },
      dropShadow: {
        glow: "0 0 10px #00e0ff",
      },
    },
  },
  plugins: [],
}
