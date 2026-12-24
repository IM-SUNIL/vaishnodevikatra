import Link from "next/link";
import Image from "next/image";

const title = "Vaishno Devi Yatra Updates | Track & Transport Status";
const description = "Find official Shrine Board updates on Vaishno Devi Yatra status, track conditions, helicopter and battery car services, plus links to the Katra and Bhawan weather guide.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "https://vaishnodevikatra.in/blogs/yatra-resume" },
  keywords: [
    "vaishno devi yatra update today",
    "mata vaishno devi yatra resume",
    "katra weather news",
    "vaishno devi helicopter status today",
    "vaishno devi latest news",
    "yatra resume status vaishno devi",
    "vaishno devi live update"
  ],
  openGraph: {
    title,
    description,
    type: "article",
  },
};

export default function YatraResumeBlog() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-cream-50 animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative bg-stone-900 overflow-hidden flex items-center py-8 md:min-h-[50svh] md:py-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="/vaishnodevi_hero_bg.png"
            alt=""
            fill
            priority
            className="object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold text-emerald-400 tracking-widest uppercase bg-emerald-950/50 border border-emerald-500/30 px-4 py-1.5 rounded-full mb-4">
            Pilgrim Information
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-display text-white leading-tight mt-2">
            Mata Vaishno Devi Yatra Updates
          </h1>
          <p className="mt-4 text-stone-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Where to check track conditions, transport services and Shrine Board advisories before your Yatra.
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-cream-100/50 border-b border-stone-200/50 py-3 text-xs font-semibold text-stone-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Link href="/" className="hover:text-saffron-600 transition-colors">Home</Link>
          <span className="text-stone-400">/</span>
          <span className="text-stone-800">News & Updates</span>
          <span className="text-stone-400">/</span>
          <span className="text-stone-800 truncate">Yatra Updates</span>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <article className="bg-white border border-stone-200/80 rounded-3xl p-6 md:p-10 shadow-xs">
          
          <div className="max-w-none text-stone-700">
            <p className="text-lg md:text-xl font-medium text-stone-700 leading-relaxed mb-6">
              Check the <a className="font-semibold text-crimson-800 underline" href="https://www.maavaishnodevi.org/">official Shri Mata Vaishno Devi Shrine Board website</a> for announcements on Yatra suspensions, resumptions and track access before leaving for Katra.
            </p>

            <h2 className="text-2xl font-bold mt-10 mb-4 border-l-4 border-emerald-500 pl-4">Current Weather & Route Status</h2>
            <p className="mb-6">
              Use the weather guide for Katra and Bhawan conditions. Check Shrine Board announcements and follow instructions from staff on the ground for track and service updates.
            </p>
            
            <ul className="space-y-3 my-6 bg-stone-50 p-6 rounded-2xl border border-stone-100 list-none pl-0">
              <li className="flex items-center gap-3">
                <Link className="font-semibold text-crimson-800 underline" href="/trek">Trek routes via Tarakote Marg and Banganga</Link>
              </li>
              <li className="flex items-center gap-3">
                <Link className="font-semibold text-crimson-800 underline" href="/services/helicopter">Helicopter service guide</Link>
              </li>
              <li className="flex items-center gap-3">
                <Link className="font-semibold text-crimson-800 underline" href="/services/battery-car">Battery car service guide</Link>
              </li>
              <li className="flex items-center gap-3">
                <Link className="font-semibold text-crimson-800 underline" href="/services/ropeway">Bhawan to Bhairon Temple ropeway guide</Link>
              </li>
            </ul>

            <h2 className="text-2xl font-bold mt-10 mb-4 border-l-4 border-saffron-500 pl-4">Important Guidelines for Pilgrims</h2>
            <p className="mb-6">
              Review registration and clothing guidance before setting out.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
              <div className="bg-white border border-stone-200 p-5 rounded-2xl shadow-xs">
                <h3 className="text-sm font-bold text-crimson-700 uppercase tracking-widest mb-2 m-0">RFID Mandatory</h3>
                <p className="text-sm text-stone-600 m-0">All pilgrims must carry their valid RFID Yatra Parchi. Do not start the trek without registering at Katra counters.</p>
              </div>
              <div className="bg-white border border-stone-200 p-5 rounded-2xl shadow-xs">
                <h3 className="text-sm font-bold text-saffron-700 uppercase tracking-widest mb-2 m-0">Warm Clothing</h3>
                <p className="text-sm text-stone-600 m-0">Temperatures drop significantly at the Bhawan and Sanjichhat. Please carry heavy woolens, especially if traveling with children or elderly.</p>
              </div>
            </div>

            <div className="mt-10 p-8 bg-crimson-50 border border-crimson-100 rounded-3xl text-center">
              <h3 className="text-xl font-bold text-crimson-900 mb-2 mt-0">Ready to start your journey?</h3>
              <p className="text-sm text-crimson-700 mb-6">Make sure you are prepared before heading out.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/services/yatra-registration" className="px-6 py-3 bg-crimson-700 hover:bg-crimson-800 text-white text-xs font-bold rounded-full shadow-md transition-all no-underline uppercase tracking-wider">
                  Get Yatra Parchi
                </Link>
                <Link href="/travel/weather" className="px-6 py-3 bg-white border border-crimson-200 hover:border-crimson-400 text-crimson-800 text-xs font-bold rounded-full shadow-xs transition-all no-underline uppercase tracking-wider">
                  Check Current Weather
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
