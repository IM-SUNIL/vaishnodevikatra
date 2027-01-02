import LocalServicePage from "@/components/LocalServicePage";

export const metadata = {
  title: { absolute: "Local Travel Guide in Katra for Vaishno Devi Yatra" },
  description: "Book a private local travel guide in Katra for Vaishno Devi Yatra assistance, half-day or full-day sightseeing and itinerary planning. Request a quote on WhatsApp.",
  alternates: { canonical: "https://vaishnodevikatra.in/travel/local-guide" },
};

export default function LocalGuidePage() {
  return <LocalServicePage
    service="guide"
    title="Local Travel Guide for Your Vaishno Devi Journey"
    subtitle="First visit to Katra, or travelling with family? Discuss your plans with a local contact and ask about private guide availability before your journey."
    details={[
      ["Full Yatra trek assistance", "Discuss the trek route, meeting point, duration and what accompanying you can include. Guide assistance cannot provide priority darshan or bypass official checks."],
      ["Half-day local guide (3–6 hours)", "Ask about orientation around Katra, short visits and planning before starting the yatra."],
      ["Full-day local sightseeing guide", "Discuss a full day of nearby attractions, which stops you wish to visit and whether transport needs to be arranged separately."],
      ["Family travel", "Ask about suitable planning for children or older travellers and what assistance can be provided."],
      ["Exploring nearby places", "Ask about private itinerary options for Katra and nearby attractions."],
    ]}
    checks={[
      "Send your travel dates, group size, preferred language and what help you need.",
      "Confirm the guide’s identity, credentials where applicable, meeting point and exact services included.",
      "Agree on total charges and cancellation terms before paying. Follow Shrine Board directions throughout the yatra.",
    ]}
    related={[["Trek route", "/trek"], ["Book local taxi", "/travel/local-taxi"], ["How to reach Katra", "/travel/how-to-reach"], ["Private hotels in Katra", "/travel/hotels"]]}
  />;
}
