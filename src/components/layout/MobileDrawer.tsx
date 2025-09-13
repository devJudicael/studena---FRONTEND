import { FC } from 'react';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const MobileDrawer: FC<MobileDrawerProps> = ({ isOpen, onClose, activeTab, setActiveTab }) => {
  if (!isOpen) return null;

  const tabs = [
    { id: 'upload', label: 'Upload', icon: 'upload' },
    { id: 'students', label: 'Étudiants', icon: 'users' },
    { id: 'teachers', label: 'Enseignants', icon: 'user-check' },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" 
        onClick={onClose}
        id="drawerBackdrop"
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-64 bg-slate-800 border-r border-white/10 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div>
            <div className="text-xl font-bold text-white tracking-tight">Studena</div>
            <div className="text-xs text-slate-400 mt-0.5">Gestion des correspondances</div>
          </div>
          <button 
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-400 hover:text-white hover:bg-white/5"
            id="closeDrawer"
          >
            <i className="lucide-x" />
          </button>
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
            id="seedDataMobile"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md bg-white/5 hover:bg-white/10 text-sm text-slate-300 transition"
          >
            <i className="lucide-database" />
            <span>Données démo</span>
          </button>
          <button
            id="resetDataMobile"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-md bg-white/5 hover:bg-white/10 text-sm text-slate-300 transition"
          >
            <i className="lucide-trash-2" />
            <span>Effacer données</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileDrawer;