// lib/getVillages.ts
export async function getVillages(): Promise<{ id: number; name: string }[]> {
  const res = await fetch("/api/villages"); // 👈 ต้องมี API endpoint นี้
  if (!res.ok) return [];
  return res.json();
}
