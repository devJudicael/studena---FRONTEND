import { FC, useState, DragEvent, useRef } from 'react';

interface DropZoneProps {
  onFileDrop: (file: File) => void;
}

const DropZone: FC<DropZoneProps> = ({ onFileDrop }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      onFileDrop(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      onFileDrop(file);
      // Reset input value to allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition ${isDragging ? 'border-indigo-500/70 bg-indigo-500/10' : 'border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        accept=".csv"
        className="hidden"
      />
      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
        <i className="lucide-upload text-slate-400" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-white/80">
          {isDragging ? 'Déposez le fichier ici' : 'Glissez-déposez un fichier CSV'}
        </p>
        <p className="text-xs text-slate-400 mt-1">ou cliquez pour sélectionner</p>
      </div>
    </div>
  );
};

export default DropZone;