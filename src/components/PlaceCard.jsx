import { Clock, MapPin, Star, Users } from "lucide-react";
import { DirectionsButton } from "./Buttons";
import { PlaceImage } from "./PlaceImage";

export function Badge({ children, tone = "green" }) {
  const tones = {
    green: "bg-forest text-white",
    amber: "bg-amber/15 text-bark",
    mist: "bg-mist text-forest",
    red: "bg-red-100 text-red-800"
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${tones[tone]}`}>{children}</span>;
}

export function PlaceCard({ place, onDetails, origin, layout = "grid" }) {
  const alsoPossibleDays = (place.suggestedDays || []).filter((day) => day !== place.day);

  return (
    <article className={`overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest/10 ${layout === "list" ? "md:flex" : ""}`}>
      <PlaceImage place={place} className={layout === "list" ? "h-56 md:h-auto md:w-72" : "h-56"} />
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          {place.mustVisit && <Badge>Must Visit</Badge>}
          {place.optional && <Badge tone="amber">Optional Place</Badge>}
          {place.weatherDependency === "High" && <Badge tone="mist">Weather Dependent</Badge>}
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-moss">{place.category}</p>
          <h3 className="mt-1 text-2xl font-bold text-bark">{place.name}</h3>
          <p className="mt-2 text-base text-forest/75">{place.shortDescription}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-forest/80">
          <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-amber text-amber" />{place.rating || "Local"} {place.reviews ? `(${place.reviews.toLocaleString()})` : ""}</span>
          <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{place.duration}</span>
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{place.day ? `Primary Day ${place.day}` : "Guide only"}</span>
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0" /> {place.crowdLevel}
          </span>
        </div>
        {alsoPossibleDays.length > 0 && (
          <p className="rounded-2xl bg-amber/10 px-3 py-2 text-sm font-bold text-bark">
            Also possible on {alsoPossibleDays.map((day) => `Day ${day}`).join(" / ")}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onDetails(place)}
            className="rounded-full border border-forest/20 px-4 py-2 text-sm font-semibold text-forest transition hover:bg-fern"
          >
            Details
          </button>
          <DirectionsButton place={place} origin={origin} />
        </div>
      </div>
    </article>
  );
}
