// utils/auth.ts
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function requireRole(allowedRoles: string[]) {
  const session = await getServerSession(authOptions);

  if (!session || !allowedRoles.includes(session.user.role)) {
    throw new Error('Unauthorized');
  }

  return session.user;
}
