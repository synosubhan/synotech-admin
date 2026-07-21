'use client';

import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { SettingsEditor } from '@/components/page-editor';
import { useAuth } from '@/components/auth-provider';
import { api } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Submission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function ContactPage() {
  const { token } = useAuth();
  const [settings, setSettings] = useState<Record<string, string> | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  const load = () => {
    if (!token) return;
    api<Record<string, string>>('/admin/contact/settings', {}, token).then(setSettings);
    api<Submission[]>('/admin/contact/submissions', {}, token).then(setSubmissions);
  };

  useEffect(load, [token]);

  return (
    <AdminLayout>
      <div className="space-y-10">
        <SettingsEditor
          title="Contact Settings"
          fields={[
            { key: 'phone', label: 'Phone' },
            { key: 'email', label: 'Email' },
            { key: 'address', label: 'Address', type: 'textarea' },
            { key: 'businessHours', label: 'Business Hours', type: 'textarea' },
            { key: 'mapEmbedUrl', label: 'Google Maps Embed URL' },
          ]}
          initialData={settings}
          onSave={async (data) => {
            await api('/admin/contact/settings', { method: 'PUT', body: JSON.stringify(data) }, token);
            setSettings(data);
          }}
        />

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Form Submissions</h2>
          {submissions.map((s) => (
            <Card key={s.id}>
              <CardContent className="flex items-start justify-between py-4">
                <div>
                  <p className="font-medium">{s.name} — {s.email}</p>
                  {s.phone && <p className="text-sm text-muted-foreground">{s.phone}</p>}
                  {s.service && <p className="text-sm">Service: {s.service}</p>}
                  <p className="mt-2 text-sm">{s.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(s.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge variant={s.isRead ? 'secondary' : 'default'}>
                    {s.isRead ? 'Read' : 'New'}
                  </Badge>
                  {!s.isRead && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        await api(`/admin/contact/submissions/${s.id}/read`, { method: 'PATCH' }, token);
                        load();
                      }}
                    >
                      Mark Read
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          {!submissions.length && <p className="text-muted-foreground">No submissions yet.</p>}
        </div>
      </div>
    </AdminLayout>
  );
}
