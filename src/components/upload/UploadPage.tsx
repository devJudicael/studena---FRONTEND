import { FC, useState } from 'react';
import DropZone from './DropZone';
import FileInfo from './FileInfo';
import Toast from '../common/Toast';

interface UploadPageProps {}

interface FileData {
  id: string;
  name: string;
  size: string;
  type: 'students' | 'teachers';
}

const UploadPage: FC<UploadPageProps> = () => {
  const [files, setFiles] = useState<FileData[]>([]);
  const [toast, setToast] = useState<{ message: string; icon?: string } | null>(null);

  const handleFileDrop = (file: File, type: 'students' | 'teachers') => {
    // Simuler l'ajout d'un fichier
    const newFile: FileData = {
      id: Math.random().toString(36).substring(2, 15),
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      type
    };
    
    setFiles(prev => [...prev, newFile]);
    showToast(`Fichier ${file.name} ajouté`, 'check');
  };

  const handleRemoveFile = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
    showToast('Fichier supprimé', 'trash-2');
  };

  const handleAddSampleFile = (type: 'students' | 'teachers') => {
    const newFile: FileData = {
      id: Math.random().toString(36).substring(2, 15),
      name: type === 'students' ? 'etudiants_exemple.csv' : 'enseignants_exemple.csv',
      size: '2.4 KB',
      type
    };
    
    setFiles(prev => [...prev, newFile]);
    showToast(`Fichier exemple ${type} ajouté`, 'file-plus');
  };

  const showToast = (message: string, icon?: string) => {
    setToast({ message, icon });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-6" data-anim-container>
      <div data-anim>
        <h1 className="text-2xl font-semibold text-white/90 tracking-tight">Upload</h1>
        <p className="text-slate-400 mt-1">Téléversez des fichiers CSV pour importer des étudiants et des enseignants.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section étudiants */}
        <div className="space-y-4" data-anim>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white/90">Étudiants</h2>
            <button 
              onClick={() => handleAddSampleFile('students')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-xs text-slate-300 transition"
            >
              <i className="lucide-file-plus w-3.5 h-3.5" />
              <span>Ajouter exemple</span>
            </button>
          </div>
          
          <DropZone onFileDrop={(file) => handleFileDrop(file, 'students')} />
          
          {files.filter(f => f.type === 'students').map(file => (
            <FileInfo 
              key={file.id} 
              file={file} 
              onRemove={() => handleRemoveFile(file.id)} 
            />
          ))}
        </div>

        {/* Section enseignants */}
        <div className="space-y-4" data-anim>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white/90">Enseignants</h2>
            <button 
              onClick={() => handleAddSampleFile('teachers')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-xs text-slate-300 transition"
            >
              <i className="lucide-file-plus w-3.5 h-3.5" />
              <span>Ajouter exemple</span>
            </button>
          </div>
          
          <DropZone onFileDrop={(file) => handleFileDrop(file, 'teachers')} />
          
          {files.filter(f => f.type === 'teachers').map(file => (
            <FileInfo 
              key={file.id} 
              file={file} 
              onRemove={() => handleRemoveFile(file.id)} 
            />
          ))}
        </div>
      </div>

      {/* Toast notification */}
      {toast && <Toast message={toast.message} icon={toast.icon} />}
    </div>
  );
};

export default UploadPage;