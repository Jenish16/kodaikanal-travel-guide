import { Car, ClipboardCheck, Home } from "lucide-react";
import { CopyButton, DirectionsButton, ExternalButton } from "./Buttons";
import { PlaceImage } from "./PlaceImage";

export function Stays({ stays }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {stays.map((stay) => (
        <article key={stay.id} className="overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-forest/10">
          <PlaceImage place={stay} className="h-52" compact />
          <div className="space-y-4 p-5">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-moss">Our booked stays</p>
            <h3 className="text-2xl font-black text-bark">{stay.name}</h3>
            <p className="font-bold text-forest">{stay.night} · {stay.dates}</p>
            <p className="text-sm leading-6 text-forest/75">{stay.why}</p>
            <div className="rounded-2xl bg-cloud p-4 text-sm text-forest/75">
              <p className="inline-flex items-center gap-2 font-bold text-bark"><Home className="h-4 w-4" /> {stay.area}</p>
              <p className="mt-2">{stay.address}</p>
            </div>
            <div className="rounded-2xl bg-fern/55 p-4 text-sm leading-6 text-forest/80">
              <p className="inline-flex items-center gap-2 font-bold text-bark"><Car className="h-4 w-4" /> Parking note</p>
              <p className="mt-1">{stay.parkingNote}</p>
            </div>
            <div>
              <p className="inline-flex items-center gap-2 font-bold text-bark"><ClipboardCheck className="h-4 w-4" /> Check-in checklist</p>
              <ul className="mt-2 space-y-1 text-sm text-forest/75">
                {stay.checklist.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              <DirectionsButton place={stay} label="Map" />
              <CopyButton value={stay.address} label="Copy address" />
              {stay.bookingLink && <CopyButton value={stay.bookingLink} label="Copy booking" />}
              {stay.bookingLink && <ExternalButton href={stay.bookingLink}>Booking</ExternalButton>}
            </div>
            <p className="text-sm font-semibold text-forest/70">Contact-host reminder: confirm parking, road approach and check-in timing before leaving the previous stop.</p>
          </div>
        </article>
      ))}
    </div>
  );
}
