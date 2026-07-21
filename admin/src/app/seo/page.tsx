'use client';

import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';
import { useAuth } from '@/components/auth-provider';
import { api } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';

interface SeoItem {
  id: string;
  pageKey: string;
  title?: string;
  description?: string;
}

export default function SeoPage() {
  const { token } = useAuth();
  const [items, setItems] = useState<SeoItem[]>([]);

  useEffect(() => {
    if (!token) return;
    api<SeoItem[]>('/admin/seo', {}, token).then(setItems);
  }, [token]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">SEO Settings</h1>
        <div className="grid gap-2">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="py-3">
                <p className="font-medium">{item.pageKey}</p>
                <p className="text-sm text-muted-foreground">{item.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <CrudManager
          title="Add / Edit SEO Entry"
          endpoint="/admin/seo"
          canDelete={false}
          fields={[
            { key: 'pageKey', label: 'Page Key (home, about, services...)', required: true },
            { key: 'title', label: 'Meta Title' },
            { key: 'description', label: 'Meta Description', type: 'textarea' },
            { key: 'keywords', label: 'Keywords' },
            { key: 'ogImage', label: 'OG Image URL' },
            { key: 'canonical', label: 'Canonical URL' },
          ]}
        />
      </div>
    </AdminLayout>
  );
}
