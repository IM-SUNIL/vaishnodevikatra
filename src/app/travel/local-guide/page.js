import LocalServicePage from "@/components/LocalServicePage";

export const metadata = {
  title: { absolute: "Local Travel Guide in Katra for Vaishno Devi Yatra" },
  description: "Enquire about a private local travel guide in Katra, Vaishno Devi itinerary planning and nearby visits. Send your travel dates by WhatsApp.",
  alternates: { canonical: "https://vaishnodevikatra.in/travel/local-guide" },
};

export default function LocalGuidePage() {
  return <LocalServicePage
    service="guide"
    title="Local Travel Guide for Your Vaishno Devi Journey"
    subtitle="First visit to Katra, or travelling with family? Discuss your plans with a local contact and ask about private guide availability before your journey."
    details={[
      ["Yatra planning", "Discuss the time you have in Katra, the trek route and meeting point."],
      ["Family travel", "Ask about suitable planning for children or older travellers and what assistance can be provided."],
      ["Exploring nearby places", "Ask about private itinerary options for Katra and nearby attractions."],
    ]}
    checks={[
      "Send your travel dates, group size, preferred language and what help you need.",
      "Confirm the guide’s identity, credentials where applicable, meeting point and exact services included.",
      "Agree on total charges and cancellation terms before paying. Follow Shrine Board directions throughout the yatra.",
    ]}
    related={[["Trek route", "/trek"], ["How to reach Katra", "/travel/how-to-reach"], ["Private hotels in Katra", "/travel/hotels"]]}
  />;
}
