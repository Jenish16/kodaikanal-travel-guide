import { Compass, Map, Menu, Mountain, Utensils, X } from "lucide-react";
import { useState } from "react";

const nav = [
  ["home", "Home"],
  ["our-trip", "Our Trip"],
  ["explore", "Explore Places"],
  ["food", "Food & Cafes"],
  ["map", "Interactive Map"],
  ["stays", "Stays"],
  ["practical", "Practical Guide"]
];

export function Header() {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/50 bg-cloud/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <button type="button" onClick={() => go("home")} className="flex items-center gap-3 text-left">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-white shadow-soft">
              <Mountain className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-base font-black text-bark">Kodaikanal</span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">Travel Guide</span>
            </span>
          </button>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {nav.map(([id, label]) => (
              <button key={id} type="button" onClick={() => go(id)} className="rounded-full px-3 py-2 text-sm font-semibold text-forest/75 hover:bg-fern hover:text-forest">
                {label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setOpen(true)} className="rounded-full p-2 text-forest hover:bg-fern lg:hidden" aria-label="Open menu">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 bg-forest/40 lg:hidden">
          <div className="ml-auto h-full w-[86%] max-w-sm bg-cloud p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="text-lg font-black text-bark">Menu</p>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-fern" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6 grid gap-2">
              {nav.map(([id, label]) => (
                <button key={id} type="button" onClick={() => go(id)} className="rounded-2xl bg-white px-4 py-4 text-left font-bold text-forest shadow-sm">
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <nav className="mobile-nav fixed bottom-0 left-0 right-0 z-40 border-t border-forest/10 bg-white/92 px-3 py-2 shadow-[0_-10px_30px_rgba(31,77,58,0.12)] backdrop-blur lg:hidden" aria-label="Mobile quick navigation">
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          <MobileTab icon={Compass} label="Trip" onClick={() => go("our-trip")} />
          <MobileTab icon={Map} label="Map" onClick={() => go("map")} />
          <MobileTab icon={Utensils} label="Food" onClick={() => go("food")} />
          <MobileTab icon={Mountain} label="Places" onClick={() => go("explore")} />
        </div>
      </nav>
    </>
  );
}

function MobileTab({ icon: Icon, label, onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-bold text-forest hover:bg-fern">
      <Icon className="h-5 w-5" />
      {label}
    </button>
  );
}
