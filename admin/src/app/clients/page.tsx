'use client';

import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';

export default function ClientsPage() {
  return (
    <AdminLayout>
      <CrudManager
        title="Clients"
        endpoint="/admin/clients"
        fields={[
          { key: 'name', label: 'Name', required: true },
          { key: 'logoUrl', label: 'Logo URL' },
          { key: 'website', label: 'Website' },
          { key: 'sortOrder', label: 'Sort Order', type: 'number' },
          { key: 'published', label: 'Published', type: 'boolean' },
        ]}
      />
    </AdminLayout>
  );
}
