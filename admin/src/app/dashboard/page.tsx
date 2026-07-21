'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/components/auth-provider';

const modules = [
  'Home', 'About', 'Services', 'Portfolio', 'Clients', 'Team',
  'Careers', 'Blog', 'Contact', 'Media Library', 'SEO', 'Website Settings',
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.name}. Manage all website content from here.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <Card key={mod}>
              <CardHeader>
                <CardTitle className="text-base">{mod}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Edit {mod.toLowerCase()} content via the sidebar.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Architecture</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>Your static HTML site in <code>public_html/</code> remains unchanged.</p>
            <p>Content is served via REST API at <code>/api/public/*</code> endpoints.</p>
            <p>Use <code>assets/js/cms-loader.js</code> to inject dynamic content into existing pages.</p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
