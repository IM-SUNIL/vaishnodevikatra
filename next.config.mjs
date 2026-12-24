/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      "atka-aarti",
      "battery-car",
      "donation",
      "helicopter",
      "room-booking",
      "ropeway",
      "yatra-registration",
    ].map((guide) => ({
      source: `/guides/${guide}`,
      destination: `/services/${guide}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
