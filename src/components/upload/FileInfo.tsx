import { FC } from 'react';

interface FileInfoProps {
  file: {
    id: string;
    name: string;
    size: string;
    type: 'students' | 'teachers';
  };
  onRemove: () => void;
}

const FileInfo: FC<FileInfoProps> = ({ file, onRemove }) => {
  return (
    <div className="flex items-center justify-between p-3 rounded-md bg-white/5 ring-1 ring-white/10">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-white/5 flex items-center justify-center">
          <i className="lucide-file-text text-slate-400" />
        </div>
        <div>
          <div className="text-sm font-medium text-white/80">{file.name}</div>
          <div className="text-xs text-slate-400 mt-0.5">{file.size}</div>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition"
      >
        <i className="lucide-x w-4 h-4" />
      </button>
    </div>
  );
};

export default FileInfo;