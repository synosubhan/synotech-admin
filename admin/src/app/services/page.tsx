'use client';

import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';

export default function ServicesPage() {
  return (
    <AdminLayout>
      <CrudManager
        title="Services"
        endpoint="/admin/services"
        fields={[
          { key: 'title', label: 'Title', required: true },
          { key: 'slug', label: 'Slug', required: true },
          { key: 'description', label: 'Description', type: 'textarea', required: true },
          { key: 'icon', label: 'Icon (emoji)' },
          { key: 'sortOrder', label: 'Sort Order', type: 'number' },
          { key: 'featured', label: 'Featured', type: 'boolean' },
          { key: 'published', label: 'Published', type: 'boolean' },
        ]}
      />
    </AdminLayout>
  );
}
