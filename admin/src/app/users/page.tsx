'use client';

import { AdminLayout } from '@/components/admin-layout';
import { CrudManager } from '@/components/crud-manager';

export default function UsersPage() {
  return (
    <AdminLayout>
      <CrudManager
        title="Users"
        endpoint="/admin/users"
        fields={[
          { key: 'email', label: 'Email', required: true },
          { key: 'password', label: 'Password (create only)', required: true },
          { key: 'name', label: 'Name', required: true },
          { key: 'role', label: 'Role (SUPER_ADMIN, ADMIN, EDITOR)' },
        ]}
      />
    </AdminLayout>
  );
}
