import { FC } from "react";
import type {
  Student,
  Teacher,
  Match,
  computeMatches,
  demoTeachers,
} from "../../data/staticData";
import MatchCard from "./MatchCard";
import EmptyState from "../common/EmptyState";

interface MatchViewProps {
  student: Student;
  onBack: () => void;
}

const MatchView: FC<MatchViewProps> = ({ student, onBack }) => {
  // Calculer les correspondances avec les enseignants
  const matches = computeMatches(student, demoTeachers);

  return (
    <div className="space-y-6" data-anim-container>
      <div className="flex items-center justify-between" data-anim>
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 ring-1 ring-white/10 text-slate-300 text-[12px] transition">
            <i className="lucide-chevron-left w-4 h-4" />
            Retour
          </button>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full overflow-hidden ring-1 ring-white/10">
              <img
                src="https://images.unsplash.com/photo-1635151227785-429f420c6b9d?w=1080&q=80"
                alt={student.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-[20px] md:text-[22px] tracking-tight font-semibold text-white/90">
                {student.name}
              </h1>
              <div className="text-[12px] text-slate-400 mt-0.5">
                {student.subjects.join(" · ")}
              </div>
            </div>
          </div>
        </div>
        <div className="text-[12px] text-slate-400">
          {matches.length
            ? `${matches.length} résultat(s)`
            : "Aucune correspondance"}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-3">
          {matches.length ? (
            matches.map((match, index) => (
              <MatchCard key={match.teacher.id} match={match} index={index} />
            ))
          ) : (
            <EmptyState
              title="Aucun match trouvé"
              description="Ajustez les matières, disponibilités ou classes."
            />
          )}
        </div>
        <div className="lg:col-span-1">
          <div className="rounded-xl bg-white/[0.03] ring-1 ring-white/10 p-4">
            <div className="text-[13px] tracking-tight font-semibold text-white/90">
              Profil étudiant
            </div>
            <div className="mt-3 space-y-2">
              <div>
                <div className="text-[11px] text-slate-400 mb-1">Matières</div>
                <div className="flex flex-wrap gap-1.5">
                  {student.subjects.map((subject, index) => (
                    <span
                      key={index}
                      className="text-[11px] px-2 py-0.5 rounded bg-white/5 ring-1 ring-white/10">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 mb-1">
                  Disponibilités
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {student.availability.map((day, index) => (
                    <span
                      key={index}
                      className="text-[11px] px-2 py-0.5 rounded bg-white/5 ring-1 ring-white/10">
                      {day}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 mb-1">Classes</div>
                <div className="flex flex-wrap gap-1.5">
                  {student.classes.map((cls, index) => (
                    <span
                      key={index}
                      className="text-[11px] px-2 py-0.5 rounded bg-white/5 ring-1 ring-white/10">
                      {cls}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-white/[0.03] ring-1 ring-white/10 p-4">
            <div className="text-[13px] tracking-tight font-semibold text-white/90">
              Score — règles
            </div>
            <ul className="mt-2 text-[12px] text-slate-400 space-y-1.5 list-disc pl-5">
              <li>+3 par matière en commun</li>
              <li>+2 par jour de disponibilité en commun</li>
              <li>+1 si au moins une classe correspond</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchView;
