'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PageEditorProps {
  title: string;
  description?: string;
  initialData: Record<string, unknown> | null;
  onSave: (data: Record<string, unknown>) => Promise<void>;
}

export function JsonPageEditor({ title, description, initialData, onSave }: PageEditorProps) {
  const [json, setJson] = useState(JSON.stringify(initialData ?? {}, null, 2));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    setError('');
    setSuccess(false);
    try {
      const parsed = JSON.parse(json);
      setSaving(true);
      await onSave(parsed);
      setSuccess(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON or save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Page Content (JSON)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={json}
            onChange={(e) => setJson(e.target.value)}
            className="min-h-[400px] font-mono text-sm"
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
          {success && <p className="text-sm text-green-600">Saved successfully.</p>}
          <Button onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

interface Field {
  key: string;
  label: string;
  type?: 'text' | 'textarea';
}

interface SettingsEditorProps {
  title: string;
  fields: Field[];
  initialData: Record<string, string> | null;
  onSave: (data: Record<string, string>) => Promise<void>;
}

export function SettingsEditor({ title, fields, initialData, onSave }: SettingsEditorProps) {
  const [form, setForm] = useState<Record<string, string>>(
    fields.reduce(
      (acc, f) => ({ ...acc, [f.key]: initialData?.[f.key] ?? '' }),
      {} as Record<string, string>,
    ),
  );
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);
    try {
      await onSave(form);
      setSuccess(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <Card>
        <CardContent className="space-y-4 pt-6">
          {fields.map((field) => (
            <div key={field.key} className="space-y-2">
              <Label htmlFor={field.key}>{field.label}</Label>
              {field.type === 'textarea' ? (
                <Textarea
                  id={field.key}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  rows={4}
                />
              ) : (
                <Input
                  id={field.key}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                />
              )}
            </div>
          ))}
          {success && <p className="text-sm text-green-600">Saved successfully.</p>}
          <Button onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
