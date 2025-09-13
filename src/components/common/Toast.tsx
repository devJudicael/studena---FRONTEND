import { FC, useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  icon?: string;
  duration?: number;
}

const Toast: FC<ToastProps> = ({ message, icon = 'check', duration = 3000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-800/90 backdrop-blur-sm ring-1 ring-white/10 shadow-lg animate-fade-in">
      <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center">
        <i className={`lucide-${icon} w-3.5 h-3.5 text-indigo-400`} />
      </div>
      <div className="text-sm text-white/90">{message}</div>
    </div>
  );
};

export default Toast;