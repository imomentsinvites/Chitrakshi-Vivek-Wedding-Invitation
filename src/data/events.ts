export type WeddingEvent = {
  id: string;
  title: string;
  eyebrow: string;
  particle: "leaf" | "marigold" | "rose";
};

export type VenueDetail = {
  event: string;
  date: string;
  address: string;
  mapUrl: string;
};

export const events: WeddingEvent[] = [
  { id: "kirtan", title: "Kirtan", eyebrow: "An auspicious beginning", particle: "rose" },
  { id: "sagan", title: "Sagan", eyebrow: "A celebration of blessings", particle: "rose" },
  { id: "bhatt", title: "Bhatt", eyebrow: "Traditions, family & togetherness", particle: "leaf" },
  { id: "cocktail", title: "Cocktail", eyebrow: "An evening of celebration", particle: "rose" },
  { id: "haldi", title: "Haldi", eyebrow: "Sunshine, smiles & blessings", particle: "marigold" },
  { id: "mehndi", title: "Mehndi", eyebrow: "Colour, music & happy moments", particle: "leaf" },
  { id: "lagan", title: "Lagan", eyebrow: "A beautiful wedding tradition", particle: "rose" },
  { id: "samaroh", title: "Samaroh", eyebrow: "The celebration of forever", particle: "rose" },
];

export const venueDetails: VenueDetail[] = [
  {
    event: "Kirtan",
    date: "10 January 2027",
    address: "C-2 830, Palam Vihar, Gurugram",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=C-2+830%2C+Palam+Vihar%2C+Gurugram%2C+Haryana",
  },
  {
    event: "Sagan (Ring Ceremony)",
    date: "18 January 2027",
    address: "Ambrosia, Bijwasan, New Delhi",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ambrosia%2C+Bijwasan%2C+New+Delhi",
  },
  {
    event: "Bhatt",
    date: "31 January 2027",
    address: "C-2 830, Palam Vihar, Gurugram",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=C-2+830%2C+Palam+Vihar%2C+Gurugram%2C+Haryana",
  },
  {
    event: "Cocktail",
    date: "4 February 2027",
    address: "Sector 57, Gurugram",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Sector+57%2C+Gurugram%2C+Haryana",
  },
  {
    event: "Haldi",
    date: "6 February 2027",
    address: "C-2 830, Palam Vihar, Gurugram",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=C-2+830%2C+Palam+Vihar%2C+Gurugram%2C+Haryana",
  },
  {
    event: "Mehndi",
    date: "8 February 2027",
    address: "C-2 830, Palam Vihar, Gurugram",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=C-2+830%2C+Palam+Vihar%2C+Gurugram%2C+Haryana",
  },
  {
    event: "Lagan Sagai",
    date: "8 February 2027",
    address: "Pradhan Farm House, Gurugram",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Pradhan+Farm+House%2C+Gurugram%2C+Haryana",
  },
  {
    event: "Final Gathering | Samaroh",
    date: "10 February 2027",
    address: "Ambrosia, Bijwasan, New Delhi",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Ambrosia%2C+Bijwasan%2C+New+Delhi",
  },
];

export const rsvpContacts = [
  { name: "Shivam Dahiya", phone: "9910490094" },
  { name: "Chetan Ahlawat", phone: "9810981122" },
];
