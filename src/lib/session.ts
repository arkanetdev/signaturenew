import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'node:crypto';

export function signature(expiry: string) {
  return createHmac('sha256', process.env.ADMIN_PASSWORD!).update('session:'+expiry).digest('hex');
}

export async function authorized() {
  const value = (await cookies()).get('studio')?.value || '';
  const [expiry, mac] = value.split('.');
  if (!process.env.ADMIN_PASSWORD || !(Number(expiry)>Date.now()) || !/^[a-f0-9]{64}$/.test(mac || '')) return false;
  return timingSafeEqual(Buffer.from(signature(expiry)), Buffer.from(mac));
}
