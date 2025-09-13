import { useState } from "react";
import { demoTeachers } from "../../data/staticData";
import type { Teacher } from "../../data/staticData";

import TeacherCard from "./TeacherCard";
import EmptyState from "../common/EmptyState";

const TeachersPage = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(demoTeachers);
  const [searchQuery, setSearchQuery] = useState("");

  // Filtrer les enseignants en fonction de la recherche
  const filteredTeachers = teachers.filter((teacher) => {
    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    return (
      teacher.name.toLowerCase().includes(query) ||
      teacher.subjects.some((s) => s.toLowerCase().includes(query)) ||
      teacher.classes.some((c) => c.toLowerCase().includes(query))
    );
  });

  return (
    <div className="space-y-6" data-anim-container>
      <div className="flex items-center justify-between" data-anim>
        <div>
          <h1 className="text-2xl font-semibold text-white/90 tracking-tight">
            Enseignants
          </h1>
          <p className="text-slate-400 mt-1">
            Gérez les profils des enseignants disponibles pour le tutorat.
          </p>
        </div>
        <div className="relative">
          <i className="lucide-search absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            id="teachersSearch"
            placeholder="Rechercher un enseignant..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-3 py-2 rounded-md bg-white/5 ring-1 ring-white/10 focus:ring-indigo-500/40 focus:outline-none text-sm placeholder:text-slate-500 text-slate-200 w-[260px] transition"
          />
        </div>
      </div>

      {filteredTeachers.length === 0 ? (
        <EmptyState
          title="Aucun enseignant trouvé"
          description="Ajoutez des enseignants via l'onglet Upload ou modifiez la recherche."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredTeachers.map((teacher, index) => (
            <TeacherCard key={teacher.id} teacher={teacher} index={index} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TeachersPage;
