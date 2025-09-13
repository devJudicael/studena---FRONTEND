import { ReactNode, useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MobileDrawer from './MobileDrawer';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout = ({ children, activeTab, setActiveTab }: LayoutProps) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      {/* Desktop sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} className="hidden md:flex" />
      
      {/* Mobile drawer */}
      <MobileDrawer 
        isOpen={isDrawerOpen} 
        onClose={closeDrawer} 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          closeDrawer();
        }} 
      />
      
      {/* Main content */}
      <div className="md:pl-64">
        <Header openDrawer={openDrawer} />
        <main className="p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;