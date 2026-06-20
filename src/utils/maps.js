const routePointValue = (point) => {
  if (!point) return "";
  if (Number.isFinite(point.latitude) && Number.isFinite(point.longitude)) {
    return `${point.latitude},${point.longitude}`;
  }
  return String(point.googleMapsQuery || point.name || "").trim();
};

export const directionsUrl = (place, origin) => {
  const destination = routePointValue(place);
  if (!destination) return "https://www.google.com/maps";

  const params = new URLSearchParams({
    api: "1",
    destination,
    travelmode: "driving"
  });
  const originValue = routePointValue(origin);
  if (originValue) params.set("origin", originValue);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
};

export const dayRouteUrl = (routePoints = []) => {
  const points = routePoints.map(routePointValue).filter(Boolean);
  if (points.length === 0) return "https://www.google.com/maps";
  if (points.length === 1) return searchUrl(points[0]);

  const params = new URLSearchParams({
    api: "1",
    origin: points[0],
    destination: points.at(-1),
    travelmode: "driving"
  });
  if (points.length > 2) params.set("waypoints", points.slice(1, -1).join("|"));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
};

export const searchUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const imageSearchUrl = (query) =>
  `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
