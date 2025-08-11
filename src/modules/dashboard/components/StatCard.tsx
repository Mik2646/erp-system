import { LucideWifi, LucideUsers, LucideShieldCheck } from "lucide-react";

const icons: unknown = {
  wifi: <LucideWifi size={28} className="text-cyan-400" />,
  users: <LucideUsers size={28} className="text-cyan-400" />,
  shield: <LucideShieldCheck size={28} className="text-cyan-400" />,
};

export default function StatCard({ icon, title, value, subtitle }: { icon: string; title: string; value: string; subtitle: string }) {
  return (
    <div className="bg-[#0f172a] p-4 rounded-xl shadow-lg border border-cyan-500/30">
      <div className="flex items-center gap-3 mb-2">
        {icons[icon]}
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      <div className="text-3xl font-bold text-cyan-300">{value}</div>
      <p className="text-sm text-gray-400">{subtitle}</p>
    </div>
  );
}
