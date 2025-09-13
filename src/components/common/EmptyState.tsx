import { FC } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: string;
}

const EmptyState: FC<EmptyStateProps> = ({ title, description, icon = 'inbox' }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-14 rounded-xl bg-white/[0.02] ring-1 ring-white/10">
      <i className={`lucide-${icon} w-6 h-6 text-slate-400`} />
      <div className="mt-2 text-[15px] tracking-tight font-semibold text-white/90">{title}</div>
      <p className="mt-1 text-sm text-slate-400">{description}</p>
    </div>
  );
};

export default EmptyState;