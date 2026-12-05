import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import DashboardClient from './DashboardClient'; // Імпортуємо клієнтську частину

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  // Серверна перевірка безпеки (сесія NextAuth; старий cookie 'admin-token' більше ніхто не ставить)
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }

  // Повертаємо клієнтський візуал
  return <DashboardClient />;
}
