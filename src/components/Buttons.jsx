import { Check, Copy, ExternalLink, Navigation, Share2 } from "lucide-react";
import { useState } from "react";
import { directionsUrl } from "../utils/maps";

export function CopyButton({ value, label = "Copy" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-3 py-2 text-sm font-semibold text-forest shadow-sm transition hover:bg-fern"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied" : label}
    </button>
  );
}

export function DirectionsButton({ place, origin, label = "Directions", className = "" }) {
  return (
    <a
      href={directionsUrl(place, origin)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#173a2c] ${className}`}
    >
      <Navigation className="h-4 w-4" />
      {label}
    </a>
  );
}

export function ShareButton() {
  const [done, setDone] = useState(false);
  const share = async () => {
    const data = {
      title: "Kodaikanal Travel Guide",
      text: "Kodaikanal Travel Guide & 4-Day Road Trip Itinerary",
      url: window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setDone(true);
        window.setTimeout(() => setDone(false), 1500);
      }
    } catch {
      // User cancelled share.
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25"
    >
      {done ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      {done ? "Link copied" : "Share"}
    </button>
  );
}

export function ExternalButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white px-3 py-2 text-sm font-semibold text-forest shadow-sm transition hover:bg-fern"
    >
      {children}
      <ExternalLink className="h-4 w-4" />
    </a>
  );
}
