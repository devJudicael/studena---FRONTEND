import { FC } from "react";
import type { Student } from "../../data/staticData";
interface StudentCardProps {
  student: Student;
  index: number;
  onViewMatch: () => void;
}

const StudentCard: FC<StudentCardProps> = ({ student, index, onViewMatch }) => {
  return (
    <div
      className="group rounded-xl bg-white/[0.03] hover:bg-white/[0.06] ring-1 ring-white/10 hover:ring-white/20 transition p-4"
      data-anim
      style={{ "--delay": index } as React.CSSProperties}>
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full overflow-hidden ring-1 ring-white/10 shrink-0">
          <img
            src="https://images.unsplash.com/photo-1635151227785-429f420c6b9d?w=1080&q=80"
            alt={student.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate">
              <div className="text-[15px] tracking-tight font-semibold text-white/90 truncate">
                {student.name}
              </div>
              <div className="text-[12px] text-slate-400 truncate mt-0.5">
                {student.subjects.join(" · ") || "—"}
              </div>
            </div>
            <button
              onClick={onViewMatch}
              className="view-match shrink-0 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 rounded bg-indigo-500/20 hover:bg-indigo-500/30 text-[11px] text-indigo-200 ring-1 ring-indigo-500/30"
              data-student={student.id}>
              Voir match
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {student.classes.map((cls, i) => (
              <span
                key={i}
                className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300">
                {cls}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
