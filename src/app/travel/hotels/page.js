import LocalServicePage from "@/components/LocalServicePage";

export const metadata = {
  title: { absolute: "Hotels in Katra near Vaishno Devi | Local Booking Enquiries" },
  description: "Enquire about private hotel options in Katra near the bus stand, railway station or yatra route. Share dates, guests and budget on WhatsApp.",
  alternates: { canonical: "https://vaishnodevikatra.in/travel/hotels" },
};

export default function KatraHotelsPage() {
  return <LocalServicePage
    service="hotel"
    title="Find Private Hotels in Katra"
    subtitle="Looking for a place to stay before or after your Vaishno Devi Yatra? Send a local contact your dates, guest count and budget to enquire about private hotels."
    details={[
      ["Near the bus stand or railway station", "Ask for accommodation convenient for arrival and departure."],
      ["Near your preferred yatra starting point", "Confirm the exact property location and how you will reach the registration counter or trek."],
      ["Budget and family rooms", "Ask about room type, number of beds, lift access, hot water, heating or AC, and meal options."],
    ]}
    checks={[
      "Share check-in and check-out dates, guests, rooms and your nightly budget.",
      "Request the hotel name, address, room photos, total price including taxes and current availability.",
      "Confirm cancellation rules and obtain the hotel’s written booking confirmation before travelling. Verify payment details independently.",
    ]}
    related={[["Shrine Board room booking guide", "/services/room-booking"], ["Local travel guide", "/travel/local-guide"], ["Book local taxi", "/travel/local-taxi"], ["How to reach Katra", "/travel/how-to-reach"]]}
  />;
}
