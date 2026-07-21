'use client';

import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';

export default function PortfolioPage() {
  return (
    <AdminLayout>
      <CrudManager
        title="Portfolio"
        endpoint="/admin/portfolio"
        fields={[
          { key: 'title', label: 'Title', required: true },
          { key: 'slug', label: 'Slug', required: true },
          { key: 'description', label: 'Description', type: 'textarea', required: true },
          { key: 'client', label: 'Client' },
          { key: 'category', label: 'Category' },
          { key: 'imageUrl', label: 'Image URL' },
          { key: 'link', label: 'Project Link' },
          { key: 'sortOrder', label: 'Sort Order', type: 'number' },
          { key: 'published', label: 'Published', type: 'boolean' },
        ]}
      />
    </AdminLayout>
  );
}
