import { useMemo, useState } from "react";
import { Checklist } from "./components/Checklist";
import { ExplorePlaces } from "./components/ExplorePlaces";
import { FoodGuide } from "./components/FoodGuide";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InteractiveMap } from "./components/InteractiveMap";
import { Itinerary } from "./components/Itinerary";
import { PlaceModal } from "./components/PlaceModal";
import { PracticalGuide } from "./components/PracticalGuide";
import { Section } from "./components/Section";
import { Stays } from "./components/Stays";
import { foodPlaces } from "./data/food";
import { itinerary, packingChecklist } from "./data/itinerary";
import { places } from "./data/places";
import { stays } from "./data/stays";

function App() {
  const [checkedPacking, setCheckedPacking] = useState([]);
  const [mealSelections, setMealSelections] = useState({});
  const [userLocation, setUserLocation] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);

  const mustVisitCount = useMemo(() => places.filter((place) => place.mustVisit).length, []);

  return (
    <div className="min-h-screen pb-20 text-forest lg:pb-0">
      <Header />
      <main>
        <Hero />
        <Section
          id="our-trip"
          eyebrow="Personal companion"
          title="Our Trip"
          description="A day-by-day Bangalore road-trip plan for 26-29 June 2026, with optional stops placed directly inside each route."
        >
          <Itinerary
            itinerary={itinerary}
            places={places}
            foodPlaces={foodPlaces}
            stays={stays}
            openPlace={setSelectedPlace}
            mealSelections={mealSelections}
            setMealSelections={setMealSelections}
          />
          <div className="mt-8">
            <Checklist items={packingChecklist} checked={checkedPacking} setChecked={setCheckedPacking} />
          </div>
        </Section>
        <Section
          id="explore"
          eyebrow="Public guide"
          title="Explore Places"
          description={`${places.length} attractions and route stops, including ${mustVisitCount} must-visit picks, optional weather-dependent viewpoints and practical access notes.`}
        >
          <ExplorePlaces places={places} openPlace={setSelectedPlace} origin={userLocation} />
        </Section>
        <Section
          id="food"
          eyebrow="Food and cafes"
          title="Food & Cafes"
          description="Search and filter highway stops, town cafes, bakeries, chocolate shops, vegetarian meals and Vattakanal options."
        >
          <FoodGuide foodPlaces={foodPlaces} origin={userLocation} />
        </Section>
        <Section
          id="map"
          eyebrow="Offline-friendly data, online tiles"
          title="Interactive Map"
          description="All core guide data is bundled locally. The map uses Leaflet and OpenStreetMap tiles without API keys; content remains visible if tiles fail."
        >
          <InteractiveMap places={places} foodPlaces={foodPlaces} stays={stays} userLocation={userLocation} setUserLocation={setUserLocation} />
        </Section>
        <Section
          id="stays"
          eyebrow="Our booked stays"
          title="Stays"
          description="These are our booked stays for this trip, not universal recommendations for every visitor."
        >
          <Stays stays={stays} />
        </Section>
        <Section
          id="practical"
          eyebrow="Before you go"
          title="Practical Guide"
          description="Driving, weather, safety and access notes for a misty late-June road trip."
        >
          <PracticalGuide />
        </Section>
      </main>
      <footer className="border-t border-forest/10 bg-forest px-4 py-10 text-white md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-black">Kodaikanal Travel Guide</p>
            <p className="mt-1 text-white/70">Static React guide for GitHub Pages. No backend, no API keys, no tracking.</p>
          </div>
          <button type="button" onClick={() => window.print()} className="rounded-full bg-white px-5 py-3 font-black text-forest">
            Printable itinerary
          </button>
        </div>
      </footer>
      <PlaceModal place={selectedPlace} onClose={() => setSelectedPlace(null)} origin={userLocation} />
    </div>
  );
}

export default App;
