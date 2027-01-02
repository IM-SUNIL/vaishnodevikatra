const WHATSAPP_NUMBER = "919797698088";

export const localServices = {
  guide: {
    path: "/travel/local-guide",
    name: "Local travel guide in Katra",
    booking: "Book Travel Guide",
    heading: "Need a local travel guide?",
    intro: "Planning your Vaishno Devi journey? Enquire with a local contact about guide availability, itinerary help and exploring Katra.",
    button: "WhatsApp for a guide",
    message: "Hi! I found you through Vaishno Devi Katra Guide. I would like to enquire about a local travel guide.\nTravel date(s):\nNumber of travellers:\nHelp needed:",
  },
  taxi: {
    path: "/travel/local-taxi",
    name: "Katra taxi service",
    booking: "Book Local Taxi",
    heading: "Need a local taxi in Katra?",
    intro: "Request a local cab, railway station or hotel pickup, Jammu airport transfer, or sightseeing trip to Shiv Khori and Patnitop.",
    button: "WhatsApp for a taxi",
    message: "Hi! I found you through Vaishno Devi Katra Guide. I would like to enquire about a local taxi.\nTravel date:\nPickup:\nDrop-off:\nPassengers:",
  },
  hotel: {
    path: "/travel/hotels",
    name: "Private hotels in Katra",
    booking: "Book Local Hotel",
    heading: "Need a hotel in Katra?",
    intro: "Get in touch with a local contact for private hotel options based on your dates, budget and preferred area in Katra.",
    button: "WhatsApp for a hotel",
    message: "Hi! I found you through Vaishno Devi Katra Guide. I would like to enquire about a private hotel in Katra.\nCheck-in:\nCheck-out:\nGuests and rooms:\nBudget per night:\nPreferred area:",
  },
  consultation: {
    path: "/travel/consultation",
    name: "Vaishno Devi travel consultation",
    booking: "Book Consultation",
    heading: "Don't know where to start?",
    intro: "Talk to a local in Katra about how to plan your Vaishno Devi journey, from travel and stays to your itinerary.",
    button: "WhatsApp for consultation",
    fee: 100,
    message: "Hi! I found you through Vaishno Devi Katra Guide. I would like to enquire about the ₹100 local travel planning consultation.\nTravelling from:\nTentative dates:\nQuestions:",
  },
};

const travelDate = { name: "date", label: "Travel date", type: "date", required: true };
const travellers = { name: "travellers", label: "Number of travellers", type: "number", required: true, min: 1, max: 100 };
const special = { name: "requirements", label: "Special requirements", placeholder: "Anything else we should know?", multiline: true };
const budget = { name: "budget", label: "Approximate budget (₹)", placeholder: "Optional" };
const yesNo = ["Yes", "No", "Not sure"];
export const localEnquiryFields = {
  guide: [travelDate, travellers,
    { name: "help", label: "Guide service", required: true, options: ["Half-day (3–6 hours)", "Full-day local sightseeing", "Full Yatra trek assistance", "Help me choose"] },
    { name: "pickup", label: "Pickup required?", options: yesNo },
    { name: "hotel", label: "Hotel already booked?", options: yesNo },
    { name: "places", label: "Places you wish to visit", placeholder: "Not decided? Discuss with your guide." },
    { name: "language", label: "Preferred language", options: ["Hindi", "English"] }, budget, special],
  taxi: [travelDate, travellers,
    { name: "pickup", label: "Pickup location", required: true, placeholder: "Katra station, hotel, Jammu airport…" },
    { name: "dropoff", label: "Drop-off or destinations", required: true, placeholder: "Hotel, Shiv Khori, Jammu, Patnitop…" },
    { name: "trip", label: "Trip type", required: true, options: ["Local pickup / drop", "One-way transfer", "Round trip", "Local sightseeing or day hire"] },
    { name: "time", label: "Pickup time", type: "time" },
    { name: "vehicle", label: "Vehicle preference", options: ["No preference", "Hatchback / Sedan", "SUV", "Tempo Traveller"] }, budget, special],
  hotel: [
    { name: "checkin", label: "Check-in date", type: "date", required: true },
    { name: "checkout", label: "Check-out date", type: "date", required: true },
    travellers,
    { name: "rooms", label: "Rooms needed", type: "number", min: 1, max: 50, required: true },
    { name: "area", label: "Preferred area", placeholder: "Railway station, bus stand, yatra route…" },
    { name: "budget", label: "Budget per night (₹)", placeholder: "Optional" }, special],
  consultation: [
    { name: "origin", label: "Travelling from", required: true, placeholder: "City or state" },
    { name: "dates", label: "Tentative travel dates", placeholder: "Not decided yet? Leave blank." },
    { name: "travellers", label: "Number of travellers", type: "number", min: 1, max: 100 },
    { name: "help", label: "What do you need help with?", required: true, options: ["Complete Yatra planning", "Train / bus / flight options", "Hotel and transport planning", "Yatra registration and trek planning", "Other questions"] },
    { name: "language", label: "Preferred language", options: ["Hindi", "English"] },
    { name: "questions", label: "Questions or preferences", placeholder: "Share anything you want to discuss", multiline: true }],
};

export function otherLocalServices(service) {
  return Object.keys(localServices).filter((key) => key !== service);
}

export function localWhatsAppUrl(service, values) {
  if (!Object.hasOwn(localServices, service)) throw new Error("Unknown local enquiry");
  const entry = localServices[service];
  const url = new URL("https://wa.me/" + WHATSAPP_NUMBER);
  let message = entry.message;
  if (values) {
    const fields = localEnquiryFields[service];
    const lines = fields.flatMap(({name, label}) => {
      const value = String(values[name] ?? "").trim().slice(0, 500);
      return value ? [`${label}: ${value}`] : [];
    });
    message = [entry.message.split("\n")[0], ...lines].join("\n");
  }
  url.searchParams.set("text", message);
  return url.toString();
}
