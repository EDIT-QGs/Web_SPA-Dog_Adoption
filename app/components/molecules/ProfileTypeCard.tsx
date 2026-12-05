import type { ReactNode } from "react";

export interface ProfileTypeCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  selected?: boolean;
  onSelect: () => void;
  className?: string;
}

export const ProfileTypeCard: React.FC<ProfileTypeCardProps> = ({
  title,
  description,
  icon,
  selected = false,
  onSelect,
  className = "",
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group flex w-full flex-col items-start gap-3 rounded-2xl border-2 p-5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2 ${
        selected
          ? "border-amber-800 bg-amber-100/70 shadow-sm"
          : "border-stone-200 bg-white hover:border-amber-400 hover:bg-stone-50"
      } ${className}`}
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
          selected
            ? "bg-amber-200/80 text-stone-900"
            : "bg-stone-100 text-stone-700 group-hover:bg-amber-100 group-hover:text-stone-900"
        }`}
      >
        {icon}
      </div>

      <div className="space-y-1">
        <h3
          className={`text-base font-semibold transition-colors ${
            selected ? "text-emerald-950" : "text-stone-900"
          }`}
        >
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-stone-600">{description}</p>
      </div>
    </button>
  );
};

export default ProfileTypeCard;