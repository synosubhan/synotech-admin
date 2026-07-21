'use client';

import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { SettingsEditor } from '@/components/page-editor';
import { useAuth } from '@/components/auth-provider';
import { api } from '@/lib/api';

export default function WebsiteSettingsPage() {
  const { token } = useAuth();
  const [data, setData] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    if (!token) return;
    api<Record<string, string>>('/admin/website-settings', {}, token).then(setData);
  }, [token]);

  return (
    <AdminLayout>
      <SettingsEditor
        title="Website Settings"
        fields={[
          { key: 'siteName', label: 'Site Name' },
          { key: 'tagline', label: 'Tagline' },
          { key: 'logoUrl', label: 'Logo URL' },
          { key: 'faviconUrl', label: 'Favicon URL' },
          { key: 'footerText', label: 'Footer Text', type: 'textarea' },
        ]}
        initialData={data}
        onSave={async (formData) => {
          await api('/admin/website-settings', { method: 'PUT', body: JSON.stringify(formData) }, token);
          setData(formData);
        }}
      />
    </AdminLayout>
  );
}
