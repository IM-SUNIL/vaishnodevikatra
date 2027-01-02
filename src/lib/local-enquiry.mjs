const WHATSAPP_NUMBER = "919797698088";

export const localServices = {
  guide: {
    path: "/travel/local-guide",
    name: "Local travel guide in Katra",
    heading: "Need a local travel guide?",
    intro: "Planning your Vaishno Devi journey? Enquire with a local contact about guide availability, itinerary help and exploring Katra.",
    button: "WhatsApp for a guide",
    message: "Hi! I found you through Vaishno Devi Katra Guide. I would like to enquire about a local travel guide.\nTravel date(s):\nNumber of travellers:\nHelp needed:",
  },
  hotel: {
    path: "/travel/hotels",
    name: "Private hotels in Katra",
    heading: "Need a hotel in Katra?",
    intro: "Get in touch with a local contact for private hotel options based on your dates, budget and preferred area in Katra.",
    button: "WhatsApp for a hotel",
    message: "Hi! I found you through Vaishno Devi Katra Guide. I would like to enquire about a private hotel in Katra.\nCheck-in:\nCheck-out:\nGuests and rooms:\nBudget per night:\nPreferred area:",
  },
};

export function localWhatsAppUrl(service) {
  const entry = localServices[service];
  if (!Object.hasOwn(localServices, service)) throw new Error("Unknown local enquiry");
  const url = new URL("https://wa.me/" + WHATSAPP_NUMBER);
  url.searchParams.set("text", entry.message);
  return url.toString();
}
