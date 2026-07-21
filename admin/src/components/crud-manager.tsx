'use client';

import { useEffect, useState, useCallback } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAuth } from '@/components/auth-provider';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface CrudField {
  key: string;
  label: string;
  type?: 'text' | 'textarea' | 'number' | 'boolean';
  required?: boolean;
}

interface CrudManagerProps<T extends { id: string }> {
  title: string;
  endpoint: string;
  fields: CrudField[];
  canDelete?: boolean;
}

export function CrudManager<T extends { id: string; published?: boolean }>({
  title,
  endpoint,
  fields,
  canDelete = true,
}: CrudManagerProps<T>) {
  const { token } = useAuth();
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<T | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Record<string, unknown>>({});

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const data = await api<T[]>(endpoint, {}, token);
      setItems(data);
    } finally {
      setLoading(false);
    }
  }, [token, endpoint]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setCreating(true);
    setEditing(null);
    setForm(fields.reduce((acc, f) => ({ ...acc, [f.key]: f.type === 'boolean' ? false : '' }), {}));
  };

  const openEdit = (item: T) => {
    setEditing(item);
    setCreating(false);
    setForm({ ...item });
  };

  const closeForm = () => {
    setEditing(null);
    setCreating(false);
    setForm({});
  };

  const save = async () => {
    if (!token) return;
    if (creating) {
      await api(endpoint, { method: 'POST', body: JSON.stringify(form) }, token);
    } else if (editing) {
      await api(`${endpoint}/${editing.id}`, { method: 'PUT', body: JSON.stringify(form) }, token);
    }
    closeForm();
    load();
  };

  const remove = async (id: string) => {
    if (!token || !confirm('Delete this item?')) return;
    await api(`${endpoint}/${id}`, { method: 'DELETE' }, token);
    load();
  };

  const displayTitle = (item: T) => {
    const titleField = fields.find((f) => f.key === 'title' || f.key === 'name');
    return titleField ? String(item[titleField.key as keyof T] ?? item.id) : item.id;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{title}</h1>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add New
        </Button>
      </div>

      {(creating || editing) && (
        <Card>
          <CardHeader>
            <CardTitle>{creating ? 'Create' : 'Edit'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field) => (
              <div key={field.key} className="space-y-2">
                <Label>{field.label}</Label>
                {field.type === 'textarea' ? (
                  <Textarea
                    value={String(form[field.key] ?? '')}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  />
                ) : field.type === 'boolean' ? (
                  <Switch
                    checked={Boolean(form[field.key])}
                    onCheckedChange={(v) => setForm({ ...form, [field.key]: v })}
                  />
                ) : field.type === 'number' ? (
                  <Input
                    type="number"
                    value={String(form[field.key] ?? '')}
                    onChange={(e) => setForm({ ...form, [field.key]: parseInt(e.target.value, 10) || 0 })}
                  />
                ) : (
                  <Input
                    value={String(form[field.key] ?? '')}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  />
                )}
              </div>
            ))}
            <div className="flex gap-2">
              <Button onClick={save}>Save</Button>
              <Button variant="outline" onClick={closeForm}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">{displayTitle(item)}</p>
                  {'published' in item && (
                    <Badge variant={item.published ? 'default' : 'secondary'} className="mt-1">
                      {item.published ? 'Published' : 'Draft'}
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(item)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  {canDelete && (
                    <Button size="sm" variant="destructive" onClick={() => remove(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
          {!items.length && <p className="text-muted-foreground">No items yet.</p>}
        </div>
      )}
    </div>
  );
}
