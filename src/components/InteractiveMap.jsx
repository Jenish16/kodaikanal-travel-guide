import L from "leaflet";
import { LocateFixed } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from "react-leaflet";
import { itinerary } from "../data/itinerary";
import { haversineKm } from "../utils/distance";
import { directionsUrl } from "../utils/maps";
import { DirectionsButton } from "./Buttons";
import { PlaceholderImage } from "./PlaceholderImage";
import { PlaceImage } from "./PlaceImage";

const colorMap = {
  attraction: "#1f4d3a",
  viewpoint: "#6d8b53",
  waterfall: "#2f7f9f",
  cafe: "#c08a37",
  restaurant: "#7a5230",
  stay: "#8b5cf6",
  optional: "#6b7280",
  user: "#111827"
};

const markerIcon = (color) =>
  L.divIcon({
    className: "",
    html: `<span class="travel-marker" style="display:block;width:20px;height:20px;background:${color}"></span>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

export function InteractiveMap({ places, foodPlaces, stays, userLocation, setUserLocation }) {
  const [filter, setFilter] = useState("All");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");

  const allMarkers = useMemo(() => {
    const attractionMarkers = places.map((place) => ({
      ...place,
      markerType: place.optional ? "optional" : place.category.toLowerCase().includes("view") ? "viewpoint" : place.category.toLowerCase().includes("water") ? "waterfall" : "attraction",
      group: "place"
    }));
    const foodMarkers = foodPlaces.map((food) => ({
      ...food,
      shortDescription: food.recommendedUse,
      day: food.daySuggestion,
      markerType: food.tags.includes("Café") || food.tags.includes("Bakery") || food.tags.includes("Chocolate") ? "cafe" : "restaurant",
      group: "food"
    }));
    const stayMarkers = stays.map((stay) => ({
      ...stay,
      shortDescription: stay.why,
      day: stay.night,
      rating: "Booked",
      markerType: "stay",
      group: "stay"
    }));
    return [...attractionMarkers, ...foodMarkers, ...stayMarkers].filter((item) => item.latitude && item.longitude);
  }, [places, foodPlaces, stays]);

  const filtered = useMemo(() => {
    if (filter === "All") return allMarkers;
    if (filter === "Food") return allMarkers.filter((item) => item.group === "food");
    if (filter === "Stays") return allMarkers.filter((item) => item.group === "stay");
    if (filter === "Optional") return allMarkers.filter((item) => item.optional);
    if (filter.startsWith("Day")) {
      const day = Number(filter.replace("Day ", ""));
      const route = itinerary.find((item) => item.day === day);
      const stopIds = new Set(route?.stops.map((stop) => stop.placeId).filter(Boolean) || []);
      return allMarkers.filter((item) => {
        if (item.group === "place") {
          return item.day === day || item.suggestedDays?.includes(day) || stopIds.has(item.id);
        }
        if (item.group === "food") {
          return item.day === "Any town day" || String(item.day).includes(`Day ${day}`);
        }
        return item.group === "stay" && item.day === `Night ${day}`;
      });
    }
    return allMarkers;
  }, [allMarkers, filter]);

  const routePositions = useMemo(() => {
    if (!filter.startsWith("Day")) return [];
    const day = Number(filter.replace("Day ", ""));
    const placeById = Object.fromEntries(places.map((place) => [place.id, place]));
    const route = itinerary.find((item) => item.day === day);
    return route?.stops
      .filter((stop) => !stop.optional)
      .map((stop) => placeById[stop.placeId])
      .filter((place) => place?.latitude && place?.longitude)
      .map((place) => [place.latitude, place.longitude]) || [];
  }, [filter, places]);

  const requestLocation = () => {
    setLocationError("");
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported in this browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude });
        setLocating(false);
      },
      (error) => {
        setLocationError(error.code === error.PERMISSION_DENIED ? "Location permission was denied. Your location is never stored or transmitted." : "Could not read current location. Try again near the trip.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white p-4 shadow-soft ring-1 ring-forest/10">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-bold text-bark">OpenStreetMap + Leaflet</p>
            <p className="text-sm text-forest/70">Location stays only in your browser. Distances shown are straight-line distances, not driving distances.</p>
          </div>
          <button type="button" onClick={requestLocation} className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 font-black text-white">
            <LocateFixed className="h-5 w-5" /> {locating ? "Locating..." : "Use My Location"}
          </button>
        </div>
        {locationError && <p className="mt-3 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-800">{locationError}</p>}
        <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
          {["All", "Day 1", "Day 2", "Day 3", "Day 4", "Food", "Stays", "Optional"].map((item) => (
            <button key={item} type="button" onClick={() => setFilter(item)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-black ${filter === item ? "bg-forest text-white" : "bg-fern text-forest"}`}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <MapContainer center={[10.238, 77.489]} zoom={11} scrollWheelZoom={false} className="shadow-soft">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapBounds markers={filtered} routePositions={routePositions} userLocation={userLocation} />
        {routePositions.length > 1 && <Polyline positions={routePositions} pathOptions={{ color: "#1f4d3a", weight: 4, opacity: 0.75 }} />}
        {filtered.map((item) => {
          const distance = haversineKm(userLocation, item);
          return (
            <Marker key={`${item.group}-${item.id}`} position={[item.latitude, item.longitude]} icon={markerIcon(colorMap[item.markerType] || colorMap.attraction)}>
              <Popup maxWidth={260}>
                <div className="space-y-2">
                  {item.image ? (
                    <PlaceImage place={item} className="h-28 rounded-xl" compact />
                  ) : (
                    <PlaceholderImage title={item.name} type={item.group === "food" ? "food" : item.group === "stay" ? "stay" : "place"} className="h-28 rounded-xl" compact />
                  )}
                  <strong>{item.name}</strong>
                  <p>{item.rating ? `${item.rating}${item.reviews ? ` · ${item.reviews.toLocaleString()} reviews` : ""}` : "Local stop"}</p>
                  <p>{item.shortDescription}</p>
                  <p>{typeof item.day === "number" ? `Primary itinerary Day ${item.day}` : item.day}</p>
                  {item.suggestedDays?.some((day) => day !== item.day) && (
                    <p>Also possible on {item.suggestedDays.filter((day) => day !== item.day).map((day) => `Day ${day}`).join(" / ")}</p>
                  )}
                  {distance && <p>Approximately {distance.toFixed(1)} km away straight-line distance.</p>}
                  <a href={directionsUrl(item, userLocation)} target="_blank" rel="noreferrer">Directions</a>
                </div>
              </Popup>
            </Marker>
          );
        })}
        {userLocation && (
          <Marker position={[userLocation.latitude, userLocation.longitude]} icon={markerIcon(colorMap.user)}>
            <Popup>Your current location. It is not stored or transmitted.</Popup>
          </Marker>
        )}
      </MapContainer>
      <div className="grid gap-3 md:grid-cols-4">
        {Object.entries({ Attractions: colorMap.attraction, Viewpoints: colorMap.viewpoint, Waterfalls: colorMap.waterfall, Cafes: colorMap.cafe, Restaurants: colorMap.restaurant, Stays: colorMap.stay, Optional: colorMap.optional }).map(([label, color]) => (
          <span key={label} className="inline-flex items-center gap-2 rounded-2xl bg-white p-3 text-sm font-bold text-forest">
            <span className="h-3 w-3 rounded-full" style={{ background: color }} /> {label}
          </span>
        ))}
      </div>
      <div className="no-print rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest/10">
        <h3 className="text-xl font-black text-bark">Quick navigation</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {filtered.slice(0, 8).map((item) => <DirectionsButton key={item.id} place={item} origin={userLocation} label={item.name} />)}
        </div>
      </div>
    </div>
  );
}

function MapBounds({ markers, routePositions, userLocation }) {
  const map = useMap();
  useEffect(() => {
    const points = markers.map((marker) => [marker.latitude, marker.longitude]);
    if (userLocation) points.push([userLocation.latitude, userLocation.longitude]);
    if (routePositions.length) points.push(...routePositions);
    if (points.length) {
      map.fitBounds(points, { padding: [35, 35], maxZoom: 13 });
    }
  }, [markers, routePositions, userLocation, map]);
  return null;
}
