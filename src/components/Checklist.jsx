import {
  Backpack,
  BatteryCharging,
  Car,
  CloudRain,
  Cookie,
  Droplets,
  FileText,
  Flashlight,
  Footprints,
  HeartPulse,
  Shirt,
  Umbrella,
  Wallet
} from "lucide-react";

const itemIcons = {
  raincoat: CloudRain,
  umbrella: Umbrella,
  "light jacket": Shirt,
  "waterproof footwear": Footprints,
  medicines: HeartPulse,
  "power bank": BatteryCharging,
  "mobile charger": BatteryCharging,
  torch: Flashlight,
  "water bottles": Droplets,
  snacks: Cookie,
  "identity documents": FileText,
  "booking confirmations": FileText,
  cash: Wallet,
  "vehicle documents": Car
};

export function Checklist({ items }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest/10">
      <h3 className="text-2xl font-black text-bark">Packing list</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = itemIcons[item] || Backpack;
          return (
            <div key={item} className="flex items-center gap-3 rounded-2xl bg-cloud p-3 text-sm font-semibold text-forest ring-1 ring-forest/5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-fern text-forest" aria-hidden="true">
                <Icon className="h-5 w-5" />
              </span>
              <span className="capitalize">{item}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
