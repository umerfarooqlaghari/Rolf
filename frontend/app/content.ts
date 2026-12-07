// All site copy and data in one place.
// Replace the [PLACEHOLDER] values before going live.

export const contact = {
  phone: "[PHONE]",
  email: "[EMAIL]", // also used as the mailto: target for the booking and notify forms
  instagram: "[@HANDLE]",
  instagramUrl: "", // e.g. https://instagram.com/handle
  city: "Fontana, California",
};

export type Genre = {
  name: string;
  moment: string;
  venue: string;
  energy: number; // 1–10, drives the "room energy" meter
};

export const genres: Genre[] = [
  { name: "Soul", moment: "Golden-hour toasts, slow dances and the song that makes the whole room hum along.", venue: "Hotel receptions, galas, anniversary dinners", energy: 6 },
  { name: "R&B", moment: "Candlelit late dinners and grooves that keep conversation warm.", venue: "Upscale restaurants, lounges, private suites", energy: 5 },
  { name: "Funk", moment: "The exact moment a room stops watching and starts moving.", venue: "Corporate parties, casino clubs", energy: 9 },
  { name: "Disco", moment: "Peak-hour floor fillers with a full low end from his own subs.", venue: "Company celebrations, ballroom nights", energy: 10 },
  { name: "Reggae", moment: "Sunlit patios, open air and a groove that never rushes.", venue: "Car shows, summer festivals, terraces", energy: 6 },
  { name: "Rock", moment: "Big-chorus classics delivered with dynamics, not just volume.", venue: "Casino showrooms, festival stages", energy: 8 },
  { name: "Smooth Jazz", moment: "First pour, first course — music that elevates without interrupting.", venue: "Wineries, tasting rooms, fine dining", energy: 3 },
];

export const venues = [
  { name: "Wineries & tasting rooms", sets: "2–3 sets", line: "Smooth jazz and soul for a crowd that came for the pour and stays for the music." },
  { name: "Restaurants & lounges", sets: "7–10 PM", line: "Dinner-service sets, full PA in and out before the last plate leaves the kitchen." },
  { name: "Corporate events", sets: "Custom", line: "Receptions, launches and holiday parties that need polish — and a dance floor later." },
  { name: "Hotels & ballrooms", sets: "Full night", line: "Galas and receptions in ballrooms at the Sheraton and Hilton tier." },
  { name: "Casinos & showrooms", sets: "4 sets", line: "In-house club nights with the range to hold a room for hours." },
  { name: "Car shows & festivals", sets: "Showcase", line: "Reggae, funk and rock for open-air crowds, on a multi-act bill or headlining." },
];

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const featuredVideo = { url: yt("eLJj12lOi4A"), place: "Japan", title: "Live in Tokyo" };

export const videos = [
  { url: yt("nYaTqyqQEz8"), place: "Nagoya, Japan", title: "Gary’s Motown Club" },
  { url: yt("8Ey5xw1ItDk"), place: "Nagoya, Japan", title: "Voice Club" },
  { url: yt("WzwFOq-HnSk"), place: "Los Angeles, CA", title: "SoCal live set" },
  { url: yt("P8IpNw16LuU"), place: "Riverside, CA", title: "Festival of Lights" },
  { url: yt("Hh-NcXTiO5Q"), place: "Oak Glen, CA", title: "Apple Annie’s" },
  { url: yt("58dMQIxQmKo"), place: "Corona, CA", title: "Tom’s Farms" },
  { url: yt("nMIlwQTmj2I"), place: "Corona, CA", title: "Rodrigo’s" },
  { url: yt("2QwB6TrR_1U"), place: "Corona, CA", title: "Tom’s Farms, encore" },
];

export const archive = [
  { url: yt("Zj6VXr7DJXI"), title: "First Impulse Band" },
  { url: yt("AHMD6boOYsM"), title: "J D Hall Band" },
  { url: yt("xDJ1jjwnoI0"), title: "Al Tune & Koul Kompany" },
  { url: yt("6SLWsmqaHOw"), title: "Past work reel" },
];

export const production = [
  { n: "i.", title: "Full concert PA, his own", line: "Two keyboards, subwoofers, mains and monitors. Nothing for the venue to rent." },
  { n: "ii.", title: "Load-in to breakdown, handled", line: "Arrives early, sound-checks quietly, packs out clean. No crew to feed." },
  { n: "iii.", title: "45-minute sets, 15-minute breaks", line: "Two to three sets for dinner service, four for a full night, one for a showcase bill." },
  { n: "iv.", title: "Southern California and beyond", line: "Based in Fontana. Inland Empire, LA, Orange County, San Diego — and travel on request." },
];

export const eventTypes = ["Winery", "Restaurant", "Corporate event", "Hotel / ballroom", "Casino", "Car show / festival", "Private celebration"];
