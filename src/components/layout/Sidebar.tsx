import { FC } from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  className?: string;
}

const Sidebar: FC<SidebarProps> = ({ activeTab, setActiveTab, className = '' }) => {
  const tabs = [
    { id: 'upload', label: 'Upload', icon: 'upload' },
    { id: 'students', label: 'Étudiants', icon: 'users' },
    { id: 'teachers', label: 'Enseignants', icon: 'user-check' },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 w-64 bg-slate-800/50 backdrop-blur-sm border-r border-white/10 flex flex-col ${className}`}>
      {/* Logo */}
      <div className="p-4 border-b border-white/10">
        <div className="text-xl font-bold text-white tracking-tight">Studena</div>
        <div className="text-xs text-slate-400 mt-0.5">Gestion des correspondances</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition ${activeTab === tab.id ? 'bg-white/10 ring-1 ring-white/15 text-white' : 'text-slate-300 hover:bg-white/5'}`}
          >
            <span className="w-5 h-5 flex items-center justify-center">
              <i className={`lucide-${tab.icon}`} />
            </span>
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Actions */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <button
          onClick={() => {
            // Seed demo data
            window.location.reload();
          }}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-md bg-white/5 hover:bg-white/10 text-sm text-slate-300 transition"
        >
          <i className="lucide-database" />
          <span>Données démo</span>
        </button>
        <button
          onClick={() => {
            // Reset data
            window.location.reload();
          }}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-md bg-white/5 hover:bg-white/10 text-sm text-slate-300 transition"
        >
          <i className="lucide-trash-2" />
          <span>Effacer données</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;