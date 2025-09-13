import { FC } from "react";
import type { Teacher } from "../../data/staticData";

interface TeacherCardProps {
  teacher: Teacher;
  index: number;
}

const TeacherCard: FC<TeacherCardProps> = ({ teacher, index }) => {
  return (
    <div
      className="group rounded-xl bg-white/[0.03] hover:bg-white/[0.06] ring-1 ring-white/10 hover:ring-white/20 transition p-4"
      data-anim
      style={{ "--delay": index } as React.CSSProperties}>
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full overflow-hidden ring-1 ring-white/10 shrink-0">
          <img
            src="https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1080&q=80"
            alt={teacher.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate">
              <div className="text-[15px] tracking-tight font-semibold text-white/90 truncate">
                {teacher.name}
              </div>
              <div className="text-[12px] text-slate-400 truncate mt-0.5">
                {teacher.subjects.join(" · ") || "—"}
              </div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {teacher.classes.slice(0, 4).map((cls, i) => (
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

export default TeacherCard;
