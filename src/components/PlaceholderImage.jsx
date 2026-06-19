import { Mountain, Coffee, Home } from "lucide-react";

const variants = {
  place: "from-forest via-moss to-amber",
  food: "from-bark via-amber to-fern",
  stay: "from-forest via-mist to-amber"
};

export function PlaceholderImage({ title, type = "place", className = "", compact = false }) {
  const Icon = type === "food" ? Coffee : type === "stay" ? Home : Mountain;
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${variants[type] || variants.place} ${className}`}
      role="img"
      aria-label={`${title} scenic placeholder image`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.45),transparent_28%),linear-gradient(180deg,transparent,rgba(0,0,0,0.36))]" />
      <div className="absolute -bottom-6 left-0 right-0 h-24 bg-[linear-gradient(135deg,rgba(255,255,255,0.35)_25%,transparent_25%),linear-gradient(225deg,rgba(255,255,255,0.3)_25%,transparent_25%)] bg-[length:80px_80px]" />
      <div className="relative z-10 flex h-full min-h-[180px] flex-col justify-end p-5 text-white">
        <Icon className="mb-3 h-8 w-8" aria-hidden="true" />
        {!compact && <p className="text-sm uppercase tracking-[0.18em] text-white/80">Kodaikanal</p>}
        <p className="text-xl font-semibold leading-tight">{title}</p>
      </div>
    </div>
  );
}
