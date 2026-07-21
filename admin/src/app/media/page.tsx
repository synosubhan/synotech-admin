'use client';

import { useEffect, useState, useRef } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { useAuth } from '@/components/auth-provider';
import { api, apiUpload, API_URL } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2 } from 'lucide-react';

interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  alt?: string;
}

export default function MediaPage() {
  const { token } = useAuth();
  const [items, setItems] = useState<MediaItem[]>([]);
  const [alt, setAlt] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => {
    if (!token) return;
    api<MediaItem[]>('/admin/media', {}, token).then(setItems);
  };

  useEffect(load, [token]);

  const upload = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file || !token) return;
    await apiUpload('/admin/media/upload', file, token, alt);
    setAlt('');
    if (fileRef.current) fileRef.current.value = '';
    load();
  };

  const remove = async (id: string) => {
    if (!token || !confirm('Delete this file?')) return;
    await api(`/admin/media/${id}`, { method: 'DELETE' }, token);
    load();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Media Library</h1>
        <Card>
          <CardContent className="flex flex-wrap items-end gap-4 pt-6">
            <Input type="file" ref={fileRef} accept="image/*,.pdf" />
            <Input placeholder="Alt text" value={alt} onChange={(e) => setAlt(e.target.value)} className="max-w-xs" />
            <Button onClick={upload}>Upload</Button>
          </CardContent>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4">
                {item.mimeType.startsWith('image/') ? (
                  <img
                    src={`${API_URL.replace('/api', '')}${item.url}`}
                    alt={item.alt || item.originalName}
                    className="mb-3 h-32 w-full rounded object-cover"
                  />
                ) : (
                  <div className="mb-3 flex h-32 items-center justify-center rounded bg-muted text-sm">
                    {item.mimeType}
                  </div>
                )}
                <p className="truncate text-sm font-medium">{item.originalName}</p>
                <p className="truncate text-xs text-muted-foreground">{item.url}</p>
                <Button size="sm" variant="destructive" className="mt-2" onClick={() => remove(item.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
