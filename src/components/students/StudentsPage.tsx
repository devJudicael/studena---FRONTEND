import { FC, useState, useEffect } from "react";
import type {
  Student,
  demoStudents,
  computeMatches,
} from "../../data/staticData";
import StudentCard from "./StudentCard";
import EmptyState from "../common/EmptyState";
import MatchView from "./MatchView";

interface StudentsPageProps {}

const StudentsPage: FC<StudentsPageProps> = () => {
  const [students, setStudents] = useState<Student[]>(demoStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null
  );

  // Filtrer les étudiants en fonction de la recherche
  const filteredStudents = students.filter((student) => {
    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(query) ||
      student.subjects.some((s) => s.toLowerCase().includes(query)) ||
      student.classes.some((c) => c.toLowerCase().includes(query))
    );
  });

  // Gérer la sélection d'un étudiant pour voir les correspondances
  const handleViewMatch = (studentId: string) => {
    setSelectedStudentId(studentId);
  };

  // Revenir à la liste des étudiants
  const handleBackToStudents = () => {
    setSelectedStudentId(null);
  };

  // Si un étudiant est sélectionné, afficher la vue des correspondances
  if (selectedStudentId) {
    const selectedStudent = students.find((s) => s.id === selectedStudentId);
    if (selectedStudent) {
      return (
        <MatchView student={selectedStudent} onBack={handleBackToStudents} />
      );
    }
  }

  return (
    <div className="space-y-6" data-anim-container>
      <div className="flex items-center justify-between" data-anim>
        <div>
          <h1 className="text-2xl font-semibold text-white/90 tracking-tight">
            Étudiants
          </h1>
          <p className="text-slate-400 mt-1">
            Gérez les profils des étudiants et trouvez des correspondances.
          </p>
        </div>
        <div className="relative">
          <i className="lucide-search absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            placeholder="Rechercher un étudiant..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-3 py-2 rounded-md bg-white/5 ring-1 ring-white/10 focus:ring-indigo-500/40 focus:outline-none text-sm placeholder:text-slate-500 text-slate-200 w-[260px] transition"
          />
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <EmptyState
          title="Aucun étudiant trouvé"
          description="Ajoutez des étudiants via l'onglet Upload ou modifiez la recherche."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredStudents.map((student, index) => (
            <StudentCard
              key={student.id}
              student={student}
              index={index}
              onViewMatch={() => handleViewMatch(student.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentsPage;
