'use client';

import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';

export default function CareersPage() {
  return (
    <AdminLayout>
      <CrudManager
        title="Careers"
        endpoint="/admin/careers"
        fields={[
          { key: 'title', label: 'Job Title', required: true },
          { key: 'slug', label: 'Slug', required: true },
          { key: 'location', label: 'Location' },
          { key: 'type', label: 'Type (Full-time, Remote, etc.)' },
          { key: 'description', label: 'Description', type: 'textarea', required: true },
          { key: 'published', label: 'Published', type: 'boolean' },
        ]}
      />
    </AdminLayout>
  );
}
