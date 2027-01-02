import LocalServicePage from "@/components/LocalServicePage";

export const metadata = {
  title: { absolute: "Katra Taxi Service | Book Local Cabs, Pickups & Sightseeing" },
  description: "Request local taxi booking in Katra for railway station, hotel or Jammu airport pickup, Shiv Khori and Patnitop sightseeing. Enquire about cab rates on WhatsApp.",
  alternates: { canonical: "https://vaishnodevikatra.in/travel/local-taxi" },
  openGraph: { title: "Katra Taxi Service | Local Cab Booking", description: "Request a private taxi for transfers or sightseeing in and around Katra.", url: "https://vaishnodevikatra.in/travel/local-taxi", type: "website" },
};

export default function LocalTaxiPage() {
  return <LocalServicePage
    service="taxi"
    title="Katra Taxi Service & Local Cab Booking"
    subtitle="Need a taxi before or after your Vaishno Devi Yatra? Request a private local cab for Katra station and hotel pickups, Jammu transfers, or nearby sightseeing. Share your route and travel date for a quote."
    details={[
      ["Katra railway station, bus stand and hotel pickup", "Share your arrival point and preferred pickup time. Confirm whether the vehicle can reach your exact hotel or permitted drop-off point."],
      ["Jammu airport or railway station to Katra", "Request a one-way or return private taxi between Jammu and Katra. Share your train or flight timing when confirming with the provider."],
      ["Katra to Shiv Khori, Patnitop and nearby sightseeing", "Request a round trip or a day hire. Discuss itinerary, waiting time, vehicle capacity, road access and whether stops are included."],
      ["Katra taxi service rates", "Ask for a route-specific total fare for a sedan, SUV or larger vehicle. Confirm fuel, tolls, parking, waiting charges and taxes before booking. Prices and availability vary by date, route and vehicle; a public fare list is not a confirmed quote."],
    ]}
    checks={[
      "Provide pickup and drop-off locations, travel date, passengers and vehicle preference.",
      "Confirm the driver’s identity, appropriate licence, commercial vehicle permit and insurance, meeting point and backup arrangements.",
      "Receive the total fare, payment and cancellation terms in writing before confirming a booking. Taxi access is subject to local road and Shrine Board restrictions; this service does not cover the pilgrimage trek itself.",
    ]}
    related={[["Book travel guide", "/travel/local-guide"], ["Book local hotel", "/travel/hotels"], ["How to reach Katra", "/travel/how-to-reach"]]}
  />;
}
