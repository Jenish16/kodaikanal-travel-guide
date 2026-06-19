import { AlertTriangle, Search, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { foodFilters } from "../data/food";
import { CopyButton, DirectionsButton } from "./Buttons";
import { Badge } from "./PlaceCard";

export function FoodGuide({ foodPlaces, origin }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    return foodPlaces
      .filter((food) => `${food.name} ${food.cuisine} ${food.recommendedUse} ${(food.bestDishes || []).join(" ")}`.toLowerCase().includes(query.toLowerCase()))
      .filter((food) => active === "All" || food.tags.includes(active))
      .sort((a, b) => (a.status === "Temporarily closed") - (b.status === "Temporarily closed") || b.rating - a.rating);
  }, [foodPlaces, query, active]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest/10">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-forest/50" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search cafes, highway stops and restaurants" className="h-12 w-full rounded-full border border-forest/15 bg-cloud pl-12 pr-4 text-forest" />
        </label>
        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          {["All", ...foodFilters].map((filter) => (
            <button key={filter} type="button" onClick={() => setActive(filter)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-black ${active === filter ? "bg-forest text-white" : "bg-fern text-forest"}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((food) => (
          <article key={food.id} className={`overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ${food.status ? "ring-red-200" : "ring-forest/10"}`}>
            <FoodImage food={food} className="h-48" />
            <div className="space-y-4 p-5">
              <div className="flex flex-wrap gap-2">
                {food.tags.slice(0, 3).map((tag) => <Badge tone="mist" key={tag}>{tag}</Badge>)}
                {food.status && <Badge tone="red">{food.status}</Badge>}
                {food.note?.includes("Few") && <Badge tone="amber">Few reviews</Badge>}
              </div>
              <div>
                <h3 className="text-2xl font-black text-bark">{food.name}</h3>
                <p className="mt-2 text-sm leading-6 text-forest/70">{food.recommendedUse}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm font-semibold text-forest/80">
                <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-amber text-amber" />{food.rating} ({food.reviews.toLocaleString()})</span>
                <span>{food.price || "Check menu"}</span>
                <span>{food.cuisine}</span>
                <span>{food.daySuggestion}</span>
              </div>
              {food.bestDishes?.length > 0 && (
                <div className="rounded-2xl bg-fern/70 p-3">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-moss">Veg picks</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {food.bestDishes.map((dish) => (
                      <span key={dish} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-forest shadow-sm ring-1 ring-forest/10">
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {food.note && (
                <p className={`inline-flex gap-2 rounded-2xl p-3 text-sm font-semibold ${food.status ? "bg-red-50 text-red-800" : "bg-amber/10 text-bark"}`}>
                  <AlertTriangle className="h-5 w-5 shrink-0" /> {food.note}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                <DirectionsButton place={food} origin={origin} />
                <CopyButton value={food.name} label="Copy" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function FoodImage({ food, className = "" }) {
  const imagePath = food.image || "/images/food/default-cafe.jpg";
  const src = `${import.meta.env.BASE_URL}${imagePath.replace(/^\//, "")}`;
  return (
    <div className={`relative overflow-hidden bg-bark ${className}`} role="img" aria-label={`${food.name} photo`}>
      <img src={src} alt={`${food.name} food guide photo`} className="h-full w-full object-cover" loading="lazy" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
    </div>
  );
}
