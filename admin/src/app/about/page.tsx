'use client';

import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { JsonPageEditor } from '@/components/page-editor';
import { useAuth } from '@/components/auth-provider';
import { api } from '@/lib/api';

export default function AboutPage() {
  const { token } = useAuth();
  const [data, setData] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    if (!token) return;
    api<Record<string, unknown>>('/admin/about', {}, token).then(setData);
  }, [token]);

  return (
    <AdminLayout>
      <JsonPageEditor
        title="About Page"
        description="Edit story, mission, stats, and values."
        initialData={data}
        onSave={async (parsed) => {
          await api('/admin/about', { method: 'PUT', body: JSON.stringify(parsed) }, token);
          setData(parsed);
        }}
      />
    </AdminLayout>
  );
}
