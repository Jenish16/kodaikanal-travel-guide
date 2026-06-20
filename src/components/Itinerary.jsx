import { Bed, Car, ChevronDown, Circle, Clock, Coffee, Home, Route, Utensils } from "lucide-react";
import { useState } from "react";
import { dayRouteUrl } from "../utils/maps";
import { Badge } from "./PlaceCard";
import { CopyButton, DirectionsButton } from "./Buttons";

export function Itinerary({ itinerary, places, foodPlaces, stays, openPlace, mealSelections, setMealSelections }) {
  const [selectedDay, setSelectedDay] = useState(1);
  const placeById = Object.fromEntries(places.map((place) => [place.id, place]));
  const foodById = Object.fromEntries(foodPlaces.map((food) => [food.id, food]));
  const stayById = Object.fromEntries(stays.map((stay) => [stay.id, stay]));

  const selectDay = (day) => setSelectedDay(day);

  return (
    <div className="space-y-6">
      <div className="sticky top-[74px] z-20 -mx-4 flex gap-2 overflow-x-auto bg-cloud/90 px-4 py-3 backdrop-blur md:mx-0 md:rounded-3xl md:bg-white/70 no-scrollbar" role="radiogroup" aria-label="Select itinerary day">
        {itinerary.map((day) => (
          <button
            key={day.day}
            type="button"
            role="radio"
            aria-checked={selectedDay === day.day}
            onClick={() => selectDay(day.day)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-black ${selectedDay === day.day ? "bg-forest text-white" : "bg-white text-forest"}`}
          >
            Day {day.day}
          </button>
        ))}
      </div>
      {itinerary.map((day) => {
        const stay = stayById[day.stayId];
        const isOpen = selectedDay === day.day;
        return (
          <article key={day.day} className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest/10">
            <button type="button" onClick={() => selectDay(day.day)} className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6">
              <span>
                <span className="text-sm font-black uppercase tracking-[0.18em] text-moss">{day.date}</span>
                <span className="mt-1 block text-2xl font-black text-bark">{day.title}</span>
              </span>
              <ChevronDown className={`h-6 w-6 shrink-0 text-forest transition ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && (
              <div className="border-t border-forest/10 p-5 md:p-6">
                <div className="grid gap-4 md:grid-cols-[1fr_0.8fr]">
                  <div className="rounded-3xl bg-fern/55 p-5">
                    <p className="inline-flex items-center gap-2 font-bold text-forest"><Route className="h-5 w-5" /> Route</p>
                    <p className="mt-2 leading-7 text-forest/80">{day.route}</p>
                    <p className="mt-3 text-sm leading-6 text-forest/70">{day.flow}</p>
                    <a
                      href={dayRouteUrl(day.routePoints)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-black text-white shadow-sm transition hover:bg-[#173a2c]"
                    >
                      <Route className="h-4 w-4" /> Open Day Route in Google Maps
                    </a>
                    <p className="mt-2 text-xs font-semibold leading-5 text-forest/65">Uses main route stops only. Optional stops can be opened separately.</p>
                  </div>
                  {stay && (
                    <div className="rounded-3xl bg-cloud p-5 ring-1 ring-forest/10">
                      <p className="inline-flex items-center gap-2 font-bold text-bark"><Home className="h-5 w-5" /> {stay.night}</p>
                      <h3 className="mt-2 text-xl font-black text-bark">{stay.name}</h3>
                      <p className="mt-2 text-sm text-forest/75">{stay.dates}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <DirectionsButton place={stay} label="Map" />
                      </div>
                    </div>
                  )}
                </div>
                <ol className="mt-6 space-y-3">
                  {day.stops.map((stop, index) => {
                    const place = stop.placeId ? placeById[stop.placeId] : null;
                    const food = stop.foodId ? foodById[stop.foodId] : null;
                    const stopKey = `day-${day.day}-stop-${index}`;
                    return (
                      <li
                        key={`${day.day}-${index}`}
                        className={`grid grid-cols-[auto_1fr] gap-3 rounded-2xl border p-4 ${stop.optional ? "border-amber/25 bg-amber/5" : "border-forest/10 bg-cloud/70"}`}
                      >
                        <span className="mt-1 text-forest" aria-hidden="true">
                          <Circle className="h-6 w-6" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-black text-bark">{place?.name || food?.name || stop.label}</p>
                            {stop.optional && <Badge tone="amber">Optional</Badge>}
                            {place?.mustVisit && <Badge>Must Visit</Badge>}
                          </div>
                          {stop.optional && (
                            <p className="mt-2 text-sm font-bold leading-6 text-amber-800">
                              Optional · {stop.optionalNote || "Add only if time, weather and energy permit."}
                            </p>
                          )}
                          {place ? (
                            <>
                              <p className="mt-1 text-sm leading-6 text-forest/70">{place.shortDescription}</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <button type="button" onClick={() => openPlace(place)} className="rounded-full border border-forest/20 px-3 py-2 text-sm font-bold text-forest hover:bg-fern">
                                  Details
                                </button>
                                <DirectionsButton place={place} />
                                <CopyButton value={place.name} label="Copy" />
                              </div>
                            </>
                          ) : food ? (
                            <>
                              <p className="mt-1 text-sm leading-6 text-forest/70">{food.recommendedUse}</p>
                              {food.bestDishes?.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {food.bestDishes.map((dish) => (
                                    <span key={dish} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-forest shadow-sm ring-1 ring-forest/10">{dish}</span>
                                  ))}
                                </div>
                              )}
                              <div className="mt-3 flex flex-wrap gap-2">
                                <a href="#food" className="rounded-full border border-forest/20 px-3 py-2 text-sm font-bold text-forest hover:bg-fern">Details</a>
                                <DirectionsButton place={food} />
                                <CopyButton value={food.name} label="Copy" />
                              </div>
                            </>
                          ) : (
                            <TimelineStop
                              stop={stop}
                              stopKey={stopKey}
                              foodById={foodById}
                              selectedFoodId={mealSelections[stopKey] || ""}
                              onSelectFood={(value) => setMealSelections((current) => ({ ...current, [stopKey]: value }))}
                            />
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function TimelineStop({ stop, stopKey, foodById, selectedFoodId, onSelectFood }) {
  if (stop.type === "food") {
    const suggestions = (stop.suggestionIds || []).map((id) => foodById[id]).filter(Boolean);
    const customSuggestions = stop.customSuggestions || [];
    const selectedFood = foodById[selectedFoodId];
    const selectedCustom = selectedFoodId.startsWith("custom:") ? selectedFoodId.replace("custom:", "") : "";

    return (
      <div className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-forest/10">
        <p className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-moss">
          <Utensils className="h-4 w-4" /> {stop.mealType || "Meal option"}
        </p>
        <label className="mt-3 block">
          <span className="sr-only">Choose food place for {stop.label}</span>
          <select
            value={selectedFoodId}
            onChange={(event) => onSelectFood(event.target.value)}
            className="h-12 w-full rounded-full border border-forest/15 bg-cloud px-4 text-sm font-bold text-forest"
          >
            <option value="">Choose a place</option>
            {suggestions.map((food) => (
              <option key={food.id} value={food.id}>
                {food.name} · {food.rating} · {food.price || "Check price"}
              </option>
            ))}
            {customSuggestions.map((item) => (
              <option key={item} value={`custom:${item}`}>
                {item}
              </option>
            ))}
          </select>
        </label>
        {selectedFood && (
          <div className="mt-3 rounded-2xl bg-fern/55 p-3 text-sm leading-6 text-forest/75">
            <p className="font-bold text-bark">{selectedFood.name}</p>
            <p>{selectedFood.recommendedUse}</p>
            <p className="mt-1">{selectedFood.cuisine} · {selectedFood.price || "Check menu"} · {selectedFood.reviews.toLocaleString()} reviews</p>
            {selectedFood.bestDishes?.length > 0 && (
              <div className="mt-3">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-moss">Veg picks</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedFood.bestDishes.map((dish) => (
                    <span key={dish} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-forest shadow-sm ring-1 ring-forest/10">
                      {dish}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <DirectionsButton place={selectedFood} label="Directions" />
              <a href="#food" className="rounded-full bg-white px-3 py-2 text-sm font-bold text-forest shadow-sm hover:bg-cloud">
                Explore food guide
              </a>
              <CopyButton value={selectedFood.name} label="Copy" />
            </div>
          </div>
        )}
        {selectedCustom && (
          <div className="mt-3 rounded-2xl bg-amber/10 p-3 text-sm font-semibold leading-6 text-bark">
            {selectedCustom}. Confirm availability locally because remote countryside food options can be limited.
          </div>
        )}
      </div>
    );
  }

  if (stop.type === "included-meal") {
    return (
      <div className="mt-3 rounded-2xl bg-fern/55 p-4 text-sm leading-6 text-forest/75">
        <p className="inline-flex items-center gap-2 font-black text-bark">
          <Coffee className="h-4 w-4" /> {stop.mealType} at stay
        </p>
        <p className="mt-1">{stop.note}</p>
      </div>
    );
  }

  const meta = stopMeta(stop.type);
  const Icon = meta.icon;

  return (
    <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-bold text-forest/70 ring-1 ring-forest/10">
      <Icon className="h-4 w-4" /> {meta.label}
    </p>
  );
}

function stopMeta(type) {
  if (type === "drive") return { label: "Drive / travel step", icon: Car };
  if (type === "stay") return { label: "Stay / check-in step", icon: Bed };
  if (type === "rest") return { label: "Rest / buffer time", icon: Clock };
  return { label: "Trip step", icon: Circle };
}
