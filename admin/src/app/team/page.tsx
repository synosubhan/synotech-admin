'use client';

import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';

export default function TeamPage() {
  return (
    <AdminLayout>
      <CrudManager
        title="Team"
        endpoint="/admin/team"
        fields={[
          { key: 'name', label: 'Name', required: true },
          { key: 'role', label: 'Role', required: true },
          { key: 'bio', label: 'Bio', type: 'textarea' },
          { key: 'photoUrl', label: 'Photo URL' },
          { key: 'linkedIn', label: 'LinkedIn URL' },
          { key: 'sortOrder', label: 'Sort Order', type: 'number' },
          { key: 'published', label: 'Published', type: 'boolean' },
        ]}
      />
    </AdminLayout>
  );
}
