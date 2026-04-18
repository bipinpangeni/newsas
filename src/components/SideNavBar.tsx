import Link from 'next/link';

interface NavItem {
  label: string;
  icon: string;
  href: string;
  active?: boolean;
}

export default function SideNavBar({ activePath }: { activePath?: string }) {
  const navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', href: '/' },
    { label: 'Agent Builder', icon: 'smart_toy', href: '/agent-builder' },
    { label: 'Knowledge Base', icon: 'database', href: '/knowledge-base' },
    { label: 'Integrations', icon: 'extension', href: '/integrations' },
    { label: 'Activity Logs', icon: 'format_list_bulleted', href: '/activity-logs' },
  ];

  return (
    <aside className="bg-surface-container-low font-headline tracking-tight antialiased h-screen w-72 fixed left-0 top-0 z-40 shadow-none flex flex-col justify-between py-10 px-6 overflow-y-auto">
      <div>
        <div className="mb-10 px-4">
          <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Ethereal</h1>
          <p className="text-sm text-on-surface-variant mt-1 font-medium">Intelligence Hub</p>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all scale-98 active:scale-95 transition-colors duration-300 ${
                  isActive
                    ? 'bg-surface-variant text-secondary font-medium'
                    : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
                }`}
              >
                <span 
                  className="material-symbols-outlined" 
                  style={{ fontVariationSettings: `'FILL' ${isActive ? 1 : 0}` }}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto">
        <Link 
          href="/agent-builder"
          className="w-full mb-6 bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 scale-98 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">add</span>
          New Agent
        </Link>
        <nav className="space-y-2 border-t border-outline-variant/15 pt-6">
          <Link
            href="/settings"
            className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container hover:text-primary rounded-lg transition-all text-sm scale-98 active:scale-95 transition-colors duration-300"
          >
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 0" }}>
              settings
            </span>
            <span>Settings</span>
          </Link>
          <Link
            href="/documentation"
            className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container hover:text-primary rounded-lg transition-all text-sm scale-98 active:scale-95 transition-colors duration-300"
          >
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 0" }}>
              menu_book
            </span>
            <span>Documentation</span>
          </Link>
        </nav>
      </div>
    </aside>
  );
}
