import { Grid2X2, List, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { placeCategories } from "../data/places";
import { PlaceCard } from "./PlaceCard";

export function ExplorePlaces({ places, openPlace, origin }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [visitType, setVisitType] = useState("All");
  const [day, setDay] = useState("All");
  const [crowd, setCrowd] = useState("All");
  const [sort, setSort] = useState("itinerary");
  const [layout, setLayout] = useState("grid");

  const filtered = useMemo(() => {
    return places
      .filter((place) => `${place.name} ${place.category} ${place.shortDescription}`.toLowerCase().includes(search.toLowerCase()))
      .filter((place) => category === "All" || place.category === category)
      .filter((place) => visitType === "All" || (visitType === "Must Visit" ? place.mustVisit : place.optional))
      .filter((place) => {
        if (day === "All") return true;
        if (day === "Guide") return !place.day && !place.suggestedDays?.length;
        const selectedDay = Number(day);
        return place.day === selectedDay || place.suggestedDays?.includes(selectedDay);
      })
      .filter((place) => crowd === "All" || place.crowdLevel?.toLowerCase().includes(crowd.toLowerCase()))
      .sort((a, b) => {
        if (sort === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sort === "popularity") return (b.reviews || 0) - (a.reviews || 0);
        return (a.day || 9) - (b.day || 9) || (a.order || 99) - (b.order || 99);
      });
  }, [places, search, category, visitType, day, crowd, sort]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest/10 lg:grid-cols-[1.2fr_repeat(5,0.7fr)_auto]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-forest/50" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search places" className="h-12 w-full rounded-full border border-forest/15 bg-cloud pl-12 pr-4 text-forest" />
        </label>
        <Select value={category} onChange={setCategory} options={["All", ...placeCategories]} label="Category" />
        <Select value={visitType} onChange={setVisitType} options={["All", "Must Visit", "Optional"]} label="Type" />
        <Select value={day} onChange={setDay} options={["All", "1", "2", "3", "4", "Guide"]} label="Day" />
        <Select value={crowd} onChange={setCrowd} options={["All", "Low", "Moderate", "High"]} label="Crowd" />
        <Select value={sort} onChange={setSort} options={["itinerary", "rating", "popularity"]} label="Sort" />
        <div className="flex rounded-full bg-fern p-1">
          <button type="button" onClick={() => setLayout("grid")} className={`rounded-full p-3 ${layout === "grid" ? "bg-white" : ""}`} aria-label="Grid view"><Grid2X2 className="h-5 w-5" /></button>
          <button type="button" onClick={() => setLayout("list")} className={`rounded-full p-3 ${layout === "list" ? "bg-white" : ""}`} aria-label="List view"><List className="h-5 w-5" /></button>
        </div>
      </div>
      <div className={layout === "grid" ? "grid gap-5 md:grid-cols-2 xl:grid-cols-3" : "grid gap-5"}>
        {filtered.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            onDetails={openPlace}
            origin={origin}
            layout={layout}
          />
        ))}
      </div>
    </div>
  );
}

function Select({ value, onChange, options, label }) {
  return (
    <label className="sr-only-parent">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-12 w-full rounded-full border border-forest/15 bg-cloud px-4 text-sm font-bold text-forest">
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}
