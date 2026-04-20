import React from 'react';
import { LayoutDashboard, Database, PowerOff, Settings, ShieldCheck, History } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'assets', icon: Database, label: 'Enheter' },
    { id: 'decommissioned', icon: PowerOff, label: 'Avvecklade' },
    { id: 'logs', icon: History, label: 'Aktivitetslogg' },
    { id: 'security', icon: ShieldCheck, label: 'Säkerhet' },
    { id: 'settings', icon: Settings, label: 'Inställningar' },
  ];

  return (
    <aside className="w-16 md:w-64 border-r border-infra-border flex flex-col h-screen sticky top-0 bg-white z-20">
      <div className="p-6 border-b border-infra-border">
        <div className="flex items-center gap-3">
          <span className="hidden md:block font-bold text-lg tracking-tight text-infra-primary">
            INFRACORE<span className="text-infra-muted font-normal"> / UNIT_MANAGER</span>
          </span>
          <div className="md:hidden w-8 h-8 bg-infra-primary rounded-lg flex items-center justify-center text-white font-bold">
            I
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 rounded-lg ${
                  activeTab === item.id
                    ? 'bg-blue-50 text-infra-primary font-semibold'
                    : 'text-infra-muted hover:bg-slate-50 hover:text-infra-ink'
                }`}
              >
                <item.icon size={18} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                <span className="hidden md:block">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-6 border-t border-infra-border mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-infra-muted">
            LA
          </div>
          <div className="hidden md:block overflow-hidden">
            <p className="text-xs font-bold truncate">Loudant Admin</p>
            <p className="text-[10px] text-infra-muted truncate">loudant@anthillstudio.se</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
