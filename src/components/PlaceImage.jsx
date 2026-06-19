export function PlaceImage({ place, className = "", compact = false }) {
  const imagePath = place.image || "/images/places/kodaikanal-monsoon-hero.jpg";
  const src = imagePath.startsWith("http")
    ? imagePath
    : `${import.meta.env.BASE_URL}${imagePath.replace(/^\//, "")}`;

  return (
    <div className={`relative overflow-hidden bg-forest ${className}`} role="img" aria-label={`${place.name} photo`}>
      <img
        src={src}
        alt={`${place.name} travel guide photo`}
        className="h-full w-full object-cover"
        loading={compact ? "eager" : "lazy"}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
    </div>
  );
}
