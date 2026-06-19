export const directionsUrl = (place, origin) => {
  const destination =
    place.latitude && place.longitude
      ? `${place.latitude},${place.longitude}`
      : encodeURIComponent(place.googleMapsQuery || place.name);
  const originPart = origin ? `&origin=${origin.latitude},${origin.longitude}` : "";
  return `https://www.google.com/maps/dir/?api=1${originPart}&destination=${destination}&travelmode=driving`;
};

export const searchUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const imageSearchUrl = (query) =>
  `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
