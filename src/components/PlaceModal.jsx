import { ExternalLink, X } from "lucide-react";
import { CopyButton, DirectionsButton } from "./Buttons";
import { Badge } from "./PlaceCard";
import { PlaceImage } from "./PlaceImage";
import { imageSearchUrl } from "../utils/maps";

export function PlaceModal({ place, onClose, origin }) {
  if (!place) return null;
  const photoReferenceUrl = imageSearchUrl(place.googleMapsQuery || `${place.name} Kodaikanal`);

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/50 p-0 md:items-center md:p-6" role="dialog" aria-modal="true" aria-labelledby="place-title">
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-cloud shadow-2xl md:mx-auto md:max-w-4xl md:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-white/85 p-4 backdrop-blur">
          <h2 id="place-title" className="text-xl font-bold text-bark">{place.name}</h2>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-forest hover:bg-fern" aria-label="Close place details">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="grid gap-6 p-5 md:grid-cols-[0.9fr_1.1fr] md:p-7">
          <div className="relative h-72 overflow-hidden rounded-3xl bg-forest shadow-soft">
            <PlaceImage place={place} className="h-full w-full" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/75">Photo reference</p>
              <h3 className="mt-1 text-2xl font-black">{place.name}</h3>
              <a
                href={photoReferenceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-forest shadow-sm transition hover:bg-cloud"
              >
                View Google Images
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {place.mustVisit && <Badge>Must Visit</Badge>}
              {place.optional && <Badge tone="amber">Optional Place</Badge>}
              {place.tags?.map((tag) => <Badge tone="mist" key={tag}>{tag}</Badge>)}
            </div>
            <p className="text-lg leading-8 text-forest/80">{place.details}</p>
            <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 text-sm text-forest/80 ring-1 ring-forest/10">
              <div><dt className="font-bold text-bark">Rating</dt><dd>{place.rating || "Not listed"} {place.reviews ? `(${place.reviews.toLocaleString()} reviews)` : ""}</dd></div>
              <div><dt className="font-bold text-bark">Duration</dt><dd>{place.duration}</dd></div>
              <div><dt className="font-bold text-bark">Crowd</dt><dd>{place.crowdLevel}</dd></div>
              <div><dt className="font-bold text-bark">Best time</dt><dd>{place.bestTime}</dd></div>
              <div><dt className="font-bold text-bark">Weather</dt><dd>{place.weatherDependency}</dd></div>
              <div><dt className="font-bold text-bark">Itinerary</dt><dd>{place.day ? `Day ${place.day}` : "Guide only"}</dd></div>
            </dl>
            <div className="grid gap-4 md:grid-cols-2">
              <InfoList title="Pros" items={place.pros} />
              <InfoList title="Cons" items={place.cons} />
            </div>
            <div className="rounded-2xl bg-white p-4 text-sm leading-6 text-forest/75 ring-1 ring-forest/10">
              <p><strong className="text-bark">Road access:</strong> {place.roadAccess}</p>
              <p className="mt-2"><strong className="text-bark">Parking:</strong> {place.parking}</p>
            </div>
            <div className="rounded-2xl bg-fern/55 p-4 text-sm leading-6 text-forest/75">
              <p className="font-bold text-bark">Photo reference</p>
              <p className="mt-1">Opens Google Images for this place. Use it as a visual reference only; verify image rights before reusing any photo.</p>
              <a
                href={photoReferenceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-forest shadow-sm transition hover:bg-cloud"
              >
                View Google image references
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              <DirectionsButton place={place} origin={origin} label="Navigate from my location" />
              <CopyButton value={place.name} label="Copy name" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoList({ title, items = [] }) {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-forest/10">
      <h3 className="font-bold text-bark">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-forest/75">
        {items.map((item) => <li key={item}>• {item}</li>)}
      </ul>
    </div>
  );
}
