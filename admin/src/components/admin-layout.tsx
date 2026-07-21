'use client';

import { useAuth } from './auth-provider';
import { Sidebar } from './sidebar';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { loading, token } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!token) return null;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-background p-8">{children}</main>
    </div>
  );
}
