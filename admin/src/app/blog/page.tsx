'use client';

import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';

export default function BlogPage() {
  return (
    <AdminLayout>
      <CrudManager
        title="Blog"
        endpoint="/admin/blog"
        fields={[
          { key: 'title', label: 'Title', required: true },
          { key: 'slug', label: 'Slug', required: true },
          { key: 'excerpt', label: 'Excerpt', type: 'textarea' },
          { key: 'content', label: 'Content', type: 'textarea', required: true },
          { key: 'coverImage', label: 'Cover Image URL' },
          { key: 'published', label: 'Published', type: 'boolean' },
        ]}
      />
    </AdminLayout>
  );
}
