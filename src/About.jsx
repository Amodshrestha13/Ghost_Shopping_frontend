import { ShieldCheck, Package, Feather } from "lucide-react"

function About() {
  return (
    <section className="relative overflow-hidden bg-white text-gray-900 py-20 sm:py-28 px-4 sm:px-6">
      {/* Glow effects */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" />

      <div className="relative max-w-[1000px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-red-500 mb-6">
            Our story
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic leading-[1.1]">
            Made Slowly.
            <span className="block pr-2 bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
              Made to Last.
            </span>
          </h2>
        </div>

        {/* Story */}
        <div className="max-w-3xl mx-auto space-y-6 text-center text-base sm:text-lg leading-relaxed text-gray-600 mb-16">
          <p>
            <span className="font-bold text-black">GHOST</span> started with a simple idea:
            clothing and gear should outlast the trend it was made for. We design jackets,
            hoodies, pants, shorts and backpacks in small batches, so every piece gets the
            attention it deserves. No seasons, no drops, no rush.
          </p>

          <p>
            We choose heavyweight, long-wearing fabrics and strong stitching, and we keep
            the designs simple so they work every day. From a hoodie for cold mornings to
            a backpack for the long trip, everything is built for people who wear their
            gear hard and keep it for years.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          <div className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-xl">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-red-600 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Built to Last</h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Tough fabrics and reinforced stitching that hold up to daily use.
            </p>
          </div>

          <div className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-xl">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-red-600 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Package size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Small Batches</h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Limited runs mean better quality control and less waste.
            </p>
          </div>

          <div className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-red-400 hover:shadow-xl">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-red-600 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Feather size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Everyday Comfort</h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Simple cuts and soft, breathable layers you will reach for first.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About