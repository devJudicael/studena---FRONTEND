import { FC } from 'react';

interface HeaderProps {
  openDrawer: () => void;
}

const Header: FC<HeaderProps> = ({ openDrawer }) => {
  return (
    <header className="sticky top-0 z-10 bg-slate-800/50 backdrop-blur-sm border-b border-white/10">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Mobile menu button */}
        <button
          onClick={openDrawer}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-400 hover:text-white hover:bg-white/5"
        >
          <i className="lucide-menu" />
        </button>

        {/* Search */}
        <div className="flex-1 max-w-lg mx-auto md:mx-0 relative">
          <i className="lucide-search absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            id="globalSearch"
            placeholder="Rechercher..."
            className="pl-9 pr-3 py-2 rounded-md bg-white/5 ring-1 ring-white/10 focus:ring-indigo-500/40 focus:outline-none text-sm placeholder:text-slate-500 text-slate-200 w-full transition"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center ml-4">
          <button
            id="newUpload"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-indigo-500 hover:bg-indigo-600 text-white text-sm transition"
          >
            <i className="lucide-plus" />
            <span className="hidden sm:inline">Nouvel upload</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;