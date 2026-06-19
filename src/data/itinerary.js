export const itinerary = [
  {
    day: 1,
    date: "Friday, 26 June 2026",
    title: "Bangalore to Kodaikanal",
    route: "Bangalore -> Dum Dum Parai View Point -> Silver Cascade Waterfall -> cafe in Kodaikanal -> Coaker's Walk -> Lakshmi Illam",
    flow: "Leave early, cover the approach viewpoints, enjoy an easy cafe stop and end with Coaker's Walk before check-in.",
    stayId: "lakshmi-illam",
    stops: [
      { label: "Leave Bangalore around 5:00 AM", type: "drive" },
      { placeId: "dum-dum-parai" },
      { placeId: "silver-cascade" },
      { label: "Cafe stop in Kodaikanal", type: "food", mealType: "Cafe stop", suggestionIds: ["moddys", "daily-bread", "macofa", "georges-gourmet"] },
      { placeId: "upper-lake-view", optional: true },
      { placeId: "coakers-walk" },
      { label: "Check in at Friday mountain-view stay", type: "stay" },
      { label: "Relax", type: "rest" }
    ]
  },
  {
    day: 2,
    date: "Saturday, 27 June 2026",
    title: "Poombarai, Mannavanur and Kookal",
    route: "Kodaikanal -> Poombarai -> Mannavanur -> Kookal Lake -> The Westwood",
    flow: "Breakfast and check out, then take the countryside route through Poombarai and Mannavanur before reaching the Kookal side.",
    stayId: "westwood-kookal",
    stops: [
      { label: "Breakfast and check out", type: "food", mealType: "Breakfast", suggestionIds: ["hotel-astoria", "daily-bread", "truly-herbivore-bakery"] },
      { placeId: "mahalakshmi-temple", optional: true },
      { placeId: "solar-observatory", optional: true },
      { placeId: "poombarai-view" },
      { placeId: "poondi-village-view", optional: true },
      { placeId: "poombarai-village" },
      { placeId: "mannavanur-lake-view" },
      { placeId: "kookal-lake", optional: true },
      { label: "Drive to The Westwood, Kookal", type: "drive" },
      { label: "Check in and relax", type: "stay" }
    ]
  },
  {
    day: 3,
    date: "Sunday, 28 June 2026",
    title: "Kookal to Kodaikanal sightseeing",
    route: "Kookal -> Kookal Lake -> Moir Point -> Pine Forest -> Guna Caves -> Vattakanal -> Sunday stay",
    flow: "Keep the morning slow at The Westwood, then follow the Kookal-to-Kodaikanal route so Moir Point comes before the forest loop.",
    stayId: "kodai-santhi-villa",
    stops: [
      { label: "Slow morning at The Westwood", type: "rest" },
      { placeId: "kookal-lake", optional: true },
      { label: "Check out around 10:00-10:30 AM", type: "stay" },
      { placeId: "moir-point", optional: true },
      { placeId: "pine-forest" },
      { placeId: "guna-cave" },
      { placeId: "pillar-rock", optional: true },
      { placeId: "upper-lake-view", optional: true },
      { placeId: "vattakanal" },
      { label: "Check in near Kodaikanal / Vattakanal", type: "stay" },
      { label: "Relax", type: "rest" }
    ]
  },
  {
    day: 4,
    date: "Monday, 29 June 2026",
    title: "Vattakanal to Bangalore",
    route: "Vattakanal -> Kodaikanal town -> Bangalore",
    flow: "Keep the final morning simple, do central lake-side stops if time allows, eat early and leave by early afternoon.",
    stayId: null,
    stops: [
      { label: "Early breakfast", type: "food", mealType: "Breakfast", suggestionIds: ["daily-bread", "hotel-astoria", "altafs"] },
      { placeId: "kodaikanal-lake" },
      { placeId: "bryant-park" },
      { label: "Early lunch", type: "food", mealType: "Lunch", suggestionIds: ["hotel-astoria", "aromas", "ten-degrees", "truly-herbivore"] },
      { label: "Leave Kodaikanal around 12:00-1:00 PM", type: "drive" },
      { label: "Reach Bangalore by 9:00-11:30 PM", type: "drive" }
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
