import { ShareButton } from "./Buttons";

export function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const heroImage = `${import.meta.env.BASE_URL}images/places/kodaikanal-lake-hero.jpg`;

  return (
    <section id="home" className="section-anchor">
      <div className="relative min-h-[88vh] overflow-hidden bg-forest">
        <img
          src={heroImage}
          alt="Trees around Kodaikanal Lake in Tamil Nadu"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(12,31,24,0.9),rgba(31,77,58,0.28),rgba(12,31,24,0.6)),radial-gradient(circle_at_75%_25%,rgba(246,240,223,0.2),transparent_30%),linear-gradient(180deg,transparent,rgba(12,31,24,0.82))]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-[linear-gradient(135deg,rgba(223,232,209,0.28)_25%,transparent_25%),linear-gradient(225deg,rgba(255,255,255,0.22)_25%,transparent_25%)] bg-[length:120px_120px]" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 md:px-6">
          <div className="max-w-4xl text-white">
            <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur">Bangalore Road Trip · 26-29 June 2026</span>
            <h1 className="mt-6 text-5xl font-black leading-[1.03] md:text-7xl">Kodaikanal Travel Guide</h1>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-white/88">A practical guide to misty viewpoints, mountain roads, peaceful villages, cafes and lakes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => go("our-trip")} className="rounded-full bg-white px-6 py-3 font-black text-forest shadow-soft transition hover:bg-fern">
                View Our Itinerary
              </button>
              <button type="button" onClick={() => go("map")} className="rounded-full border border-white/35 bg-white/12 px-6 py-3 font-black text-white backdrop-blur transition hover:bg-white/22">
                Explore Map
              </button>
              <ShareButton />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-5 max-w-7xl px-4 md:px-6">
        <p className="rounded-3xl border border-amber/25 bg-amber/10 p-4 text-sm font-semibold text-bark">
          Mountain weather can change quickly. Opening hours, road conditions and visibility should be checked before travelling.
        </p>
      </div>
    </section>
  );
}
