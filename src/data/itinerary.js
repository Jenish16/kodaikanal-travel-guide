export const itinerary = [
  {
    day: 1,
    date: "Friday, 26 June 2026",
    title: "Bangalore to Kodaikanal",
    route: "Bangalore -> Kodaikanal",
    flow: "Leave around 5:00 AM, take practical highway breaks, cover the approach stops and finish with an easy town-side evening before check-in.",
    stayId: "lakshmi-illam",
    routePoints: [
      { name: "Bangalore", googleMapsQuery: "Bangalore, Karnataka" },
      { name: "Dum Dum Parai View Point", latitude: 10.2645, longitude: 77.5478 },
      { name: "Silver Cascade Waterfall", latitude: 10.239, longitude: 77.5212 },
      { name: "Coaker's Walk", latitude: 10.2304, longitude: 77.4891 },
      { name: "Lakshmi Illam", latitude: 10.241, longitude: 77.49 }
    ],
    stops: [
      { label: "Leave Bangalore around 5:00 AM", type: "drive" },
      { label: "Breakfast around Krishnagiri", type: "food", mealType: "Breakfast", suggestionIds: ["murugan-idli"] },
      { label: "Tea / short break around Salem if required", type: "food", mealType: "Tea break", suggestionIds: ["sree-saravana-bhavan"] },
      { label: "Lunch around Dindigul or Batlagundu", type: "food", mealType: "Lunch", suggestionIds: ["zett-veg", "eden-garden"] },
      { placeId: "manjalar-dam-view", optional: true, optionalNote: "Slight detour · Add only if running early." },
      { placeId: "dum-dum-parai" },
      { placeId: "silver-cascade" },
      { label: "Cafe stop in Kodaikanal", type: "food", mealType: "Cafe stop", suggestionIds: ["moddys", "daily-bread", "macofa", "georges-gourmet"] },
      { placeId: "coakers-walk" },
      { placeId: "mahalakshmi-temple", optional: true, optionalNote: "Short peaceful stop · Add only if time and energy permit." },
      { placeId: "upper-lake-view", optional: true, optionalNote: "Quick viewpoint · Skip if visibility is poor." },
      { placeId: "bryant-park", optional: true, optionalNote: "Only if time remains near town." },
      { placeId: "kodaikanal-lake", optional: true, optionalNote: "Short lake walk only if time permits." },
      { label: "Check in at Lakshmi Illam", type: "stay" },
      { label: "Relax", type: "rest" }
    ]
  },
  {
    day: 2,
    date: "Saturday, 27 June 2026",
    title: "Poombarai, Mannavanur and Kookal",
    route: "Kodaikanal -> Poombarai -> Mannavanur -> Kookal",
    flow: "Check out after breakfast, follow the countryside road through Poombarai and Mannavanur, then reach Kookal with daylight in hand.",
    stayId: "westwood-kookal",
    routePoints: [
      { name: "Lakshmi Illam", latitude: 10.241, longitude: 77.49 },
      { name: "Poombarai View Point", latitude: 10.2692, longitude: 77.4496 },
      { name: "Poombarai Village", latitude: 10.2784, longitude: 77.4444 },
      { name: "Mannavanur Lake", latitude: 10.3253, longitude: 77.3487 },
      { name: "The Westwood Kookal", latitude: 10.355, longitude: 77.373 }
    ],
    stops: [
      { label: "Breakfast and check out", type: "food", mealType: "Breakfast", suggestionIds: ["hotel-astoria", "daily-bread", "truly-herbivore-bakery"] },
      { placeId: "moir-point", optional: true, optionalNote: "En-route viewpoint · Skip if visibility is poor." },
      { placeId: "poombarai-view" },
      { placeId: "poombarai-village" },
      { placeId: "poondi-countryside" },
      { placeId: "mannavanur-lake-view" },
      { placeId: "mannavanur-eco-camp", optional: true, optionalNote: "Only if accessible and time permits." },
      { label: "Drive toward Kookal", type: "drive" },
      { placeId: "kookal-lake", optional: true, optionalNote: "Visit only before dark and if road conditions are comfortable." },
      { label: "Check in at The Westwood", type: "stay" },
      { label: "Relax", type: "rest" },
      { label: "Dinner at The Westwood", type: "included-meal", mealType: "Dinner", note: "Dinner is planned at the property." }
    ]
  },
  {
    day: 3,
    date: "Sunday, 28 June 2026",
    title: "Kookal to Kodaikanal sightseeing",
    route: "Kookal -> Pine Forest -> Guna Cave -> Kodai Santhi Villa",
    flow: "Keep the morning slow, leave Kookal around 10:00-10:30 AM and follow the western sightseeing road before checking in.",
    stayId: "kodai-santhi-villa",
    routePoints: [
      { name: "The Westwood Kookal", latitude: 10.355, longitude: 77.373 },
      { name: "Pine Forest", latitude: 10.2155, longitude: 77.4646 },
      { name: "Guna Cave", latitude: 10.2091, longitude: 77.4618 },
      { name: "Kodai Santhi Villa", latitude: 10.229, longitude: 77.488 }
    ],
    stops: [
      { label: "Slow morning at The Westwood", type: "rest" },
      { label: "Breakfast at The Westwood", type: "included-meal", mealType: "Breakfast", note: "Breakfast is planned at the property." },
      { placeId: "kookal-lake", optional: true, optionalNote: "Only if road, time and weather allow; skip if covered on Day 2." },
      { label: "Check out around 10:00-10:30 AM", type: "stay" },
      { placeId: "moir-point", optional: true, optionalNote: "Quick viewpoint on the way · Skip if visibility is poor." },
      { placeId: "pine-forest" },
      { placeId: "guna-cave" },
      { placeId: "pillar-rock", optional: true, optionalNote: "Only if visibility is good." },
      { placeId: "green-valley-view", optional: true, optionalNote: "Only if visibility is good." },
      { placeId: "upper-lake-view", optional: true, optionalNote: "Quick viewpoint · Skip if covered on Day 1 or visibility is poor." },
      { placeId: "mahalakshmi-temple", optional: true, optionalNote: "Short peaceful stop · Skip if covered on Day 1." },
      { label: "Check in at Kodai Santhi Villa", type: "stay" },
      { label: "Relax", type: "rest" }
    ]
  },
  {
    day: 4,
    date: "Monday, 29 June 2026",
    title: "Vattakanal to Bangalore",
    route: "Vattakanal -> Kodaikanal town -> Bangalore",
    flow: "Start with Vattakanal, keep every town add-on optional, eat early and leave Kodaikanal by 12:00-1:00 PM.",
    stayId: null,
    routePoints: [
      { name: "Kodai Santhi Villa", latitude: 10.229, longitude: 77.488 },
      { name: "Vattakanal", latitude: 10.2166, longitude: 77.4899 },
      { name: "Bangalore", googleMapsQuery: "Bangalore, Karnataka" }
    ],
    stops: [
      { label: "Early breakfast", type: "food", mealType: "Breakfast", suggestionIds: ["daily-bread", "hotel-astoria"] },
      { placeId: "vattakanal" },
      { placeId: "vattakanal-waterfalls", optional: true, optionalNote: "Only if weather and the path are safe." },
      { foodId: "altafs", optional: true, optionalNote: "Optional cafe stop with Vattakanal." },
      { placeId: "kodaikanal-lake", optional: true, optionalNote: "Only if departure is not delayed." },
      { placeId: "bryant-park", optional: true, optionalNote: "Only if time permits near the lake." },
      { placeId: "solar-observatory", optional: true, optionalNote: "Confirm opening hours before going; skip if it delays the return." },
      { placeId: "upper-lake-view", optional: true, optionalNote: "Quick viewpoint · Skip if already covered or visibility is poor." },
      { label: "Early lunch", type: "food", mealType: "Lunch", suggestionIds: ["truly-herbivore", "aromas", "ten-degrees"] },
      { label: "Leave Kodaikanal around 12:00-1:00 PM", type: "drive" },
      { label: "Dindigul food break", type: "food", mealType: "Food break", suggestionIds: ["zett-veg"] },
      { label: "Salem tea or dinner break", type: "food", mealType: "Tea or dinner", suggestionIds: ["sree-saravana-bhavan"] },
      { label: "Krishnagiri break only if the driver needs rest", type: "drive" },
      { label: "Reach Bangalore around 9:00-11:30 PM", type: "drive" }
    ]
  }
];

export const packingChecklist = [
  "raincoat",
  "umbrella",
  "light jacket",
  "waterproof footwear",
  "medicines",
  "power bank",
  "mobile charger",
  "torch",
  "water bottles",
  "snacks",
  "identity documents",
  "booking confirmations",
  "cash",
  "vehicle documents"
];
