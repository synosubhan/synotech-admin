'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Info,
  Briefcase,
  FolderKanban,
  Building2,
  Users,
  GraduationCap,
  FileText,
  Mail,
  Image,
  Search,
  Settings,
  LayoutDashboard,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from './auth-provider';
import { hasMinRole, Role } from '@/lib/auth';
import { Button } from './ui/button';

const navItems: { href: string; label: string; icon: React.ElementType; minRole?: Role }[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/home', label: 'Home', icon: Home },
  { href: '/about', label: 'About', icon: Info },
  { href: '/services', label: 'Services', icon: Briefcase },
  { href: '/portfolio', label: 'Portfolio', icon: FolderKanban },
  { href: '/clients', label: 'Clients', icon: Building2 },
  { href: '/team', label: 'Team', icon: Users },
  { href: '/careers', label: 'Careers', icon: GraduationCap },
  { href: '/blog', label: 'Blog', icon: FileText },
  { href: '/contact', label: 'Contact', icon: Mail },
  { href: '/media', label: 'Media Library', icon: Image },
  { href: '/seo', label: 'SEO Settings', icon: Search, minRole: 'ADMIN' },
  { href: '/website-settings', label: 'Website Settings', icon: Settings, minRole: 'ADMIN' },
  { href: '/users', label: 'Users', icon: Users, minRole: 'SUPER_ADMIN' },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-card">
      <div className="border-b p-6">
        <h1 className="text-lg font-bold">SynoTech CMS</h1>
        <p className="text-xs text-muted-foreground">Content Admin Panel</p>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {navItems
            .filter((item) => !item.minRole || (user && hasMinRole(user.role, item.minRole)))
            .map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + '/');
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
        </ul>
      </nav>
      <div className="border-t p-4">
        <div className="mb-3 px-3">
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-muted-foreground">{user?.role.replace('_', ' ')}</p>
        </div>
        <Button variant="ghost" className="w-full justify-start" onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </Button>
      </div>
    </aside>
  );
}
