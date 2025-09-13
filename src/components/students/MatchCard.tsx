import { FC } from "react";
import type { Match } from "../../data/staticData";

interface MatchCardProps {
  match: Match;
  index: number;
}

const MatchCard: FC<MatchCardProps> = ({ match, index }) => {
  // Normaliser le score pour l'affichage de la barre de progression
  const maxScore = Math.max(10, match.score + 3); // normaliser un peu
  const pct = Math.min(100, Math.round((match.score / maxScore) * 100));

  // Fonction pour mettre en majuscule la première lettre
  const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div
      className="rounded-xl bg-white/[0.03] ring-1 ring-white/10 p-4 hover:bg-white/[0.05] hover:ring-white/20 transition"
      data-anim
      style={{ "--delay": index } as React.CSSProperties}>
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full overflow-hidden ring-1 ring-white/10">
          <img
            src="https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80"
            alt={match.teacher.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate">
              <div className="text-[15px] tracking-tight font-semibold text-white/90 truncate">
                {match.teacher.name}
              </div>
              <div className="text-[12px] text-slate-400 truncate mt-0.5">
                {match.teacher.subjects.join(" · ")}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[12px] text-slate-300">
                {match.score} pts
              </div>
              <div className="mt-1 w-28 h-1.5 rounded bg-white/5 ring-1 ring-white/10 overflow-hidden">
                <div
                  className="h-full bg-indigo-500/70"
                  style={{ width: `${pct}%` }}></div>
              </div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {match.details.subj.map((subject, i) => (
              <span
                key={`subj-${i}`}
                className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/10 ring-1 ring-emerald-500/30 text-emerald-200">
                Matière: {subject}
              </span>
            ))}
            {match.details.days.map((day, i) => (
              <span
                key={`day-${i}`}
                className="text-[11px] px-2 py-0.5 rounded-md bg-indigo-500/10 ring-1 ring-indigo-500/30 text-indigo-200">
                Dispo: {capitalize(day)}
              </span>
            ))}
            {match.details.classes.map((cls, i) => (
              <span
                key={`class-${i}`}
                className="text-[11px] px-2 py-0.5 rounded-md bg-fuchsia-500/10 ring-1 ring-fuchsia-500/30 text-fuchsia-200">
                Classe: {cls}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchCard;
