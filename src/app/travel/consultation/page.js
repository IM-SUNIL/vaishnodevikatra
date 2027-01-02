import LocalServicePage from "@/components/LocalServicePage";

export const metadata = {
  title: { absolute: "Vaishno Devi Yatra Planning Consultation | Local Expert in Katra ₹100" },
  description: "Not sure how to plan your Vaishno Devi Yatra? Get a ₹100 local travel planning consultation for transport, hotel options, registration, trek route and itinerary planning in Katra.",
  alternates: { canonical: "https://vaishnodevikatra.in/travel/consultation" },
  openGraph: { title: "Plan Your Vaishno Devi Yatra with a Local · ₹100 Consultation", description: "Discuss your travel plans and questions with a local in Katra before booking.", url: "https://vaishnodevikatra.in/travel/consultation", type: "website" },
};

export default function ConsultationPage() {
  return <LocalServicePage
    service="consultation"
    title="Plan Your Vaishno Devi Yatra with a Local"
    subtitle="First time travelling to Vaishno Devi and not sure where to start? For ₹100, request a personal travel planning consultation with a local in Katra. Get help deciding how to reach Katra, what to book, where to stay and how to plan your journey."
    details={[
      ["Train, bus and flight planning", "Discuss where you are travelling from, practical arrival points, connections and the transport options that suit your budget and dates."],
      ["Hotel and local transport", "Discuss which area to stay in, budget and room preferences, pickup points, taxis and local sightseeing options."],
      ["Yatra registration and trek planning", "Get help understanding RFID registration, the route to Bhawan, what to carry and accessibility options for your group."],
      ["Personal itinerary and estimated budget", "Share the time you have, your interests and travel preferences to build a practical plan. Discuss which arrangements you need to make and in what order."],
    ]}
    checks={[
      "Share your starting city and what you need help with. It is fine if your dates or itinerary are not decided yet.",
      "Agree on the session timing and how you will communicate with the local consultant on WhatsApp.",
      "The ₹100 fee covers planning advice; hotel, train, bus, flight, taxi and other travel costs are separate. Confirm payment details and session availability before paying.",
    ]}
    related={[["How to reach Katra", "/travel/how-to-reach"], ["Yatra registration guide", "/services/yatra-registration"], ["Book travel guide", "/travel/local-guide"], ["Book local taxi", "/travel/local-taxi"], ["Book local hotel", "/travel/hotels"]]}
  />;
}
