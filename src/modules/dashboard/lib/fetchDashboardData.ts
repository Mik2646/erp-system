export async function fetchDashboardData(villageId: number) {
  const res = await fetch(`/api/dashboard?villageId=${villageId}`);
  if (!res.ok) {
    throw new Error('ไม่สามารถโหลดข้อมูลแดชบอร์ดได้');
  }
  return res.json();
}
