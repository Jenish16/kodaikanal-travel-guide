import { AlertTriangle, Car, CloudRain, ShieldCheck } from "lucide-react";
import { practicalGuide } from "../data/practicalGuide";

const sections = [
  ["Driving notes", practicalGuide.driving, Car],
  ["Weather notes", practicalGuide.weather, CloudRain],
  ["Safety", practicalGuide.safety, ShieldCheck]
];

export function PracticalGuide() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {sections.map(([title, items, Icon]) => (
        <article key={title} className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-forest/10">
          <Icon className="h-8 w-8 text-amber" />
          <h3 className="mt-4 text-2xl font-black text-bark">{title}</h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-forest/78">
            {items.map((item) => <li key={item}>• {item}</li>)}
          </ul>
        </article>
      ))}
      <div className="rounded-3xl border border-amber/25 bg-amber/10 p-5 lg:col-span-3">
        <p className="flex gap-3 font-bold text-bark"><AlertTriangle className="h-6 w-6 shrink-0" /> {practicalGuide.disclaimer}</p>
      </div>
    </div>
  );
}
