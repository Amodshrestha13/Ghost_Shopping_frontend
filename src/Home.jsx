import { Link } from "react-router-dom"
import { PhoneCall, ArrowRight } from "lucide-react"

function Home() {
  return (
    <div className="relative flex items-center min-h-[700px] bg-cover bg-center bg-[url('/homeimg.png')]">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />

      {/* Content */}
      <div className="relative w-full max-w-[1100px] mx-auto px-5 sm:px-8 py-20">
        <div className="max-w-[680px]">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-red-400 backdrop-blur">
            New Season
          </span>

          <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-black uppercase italic leading-[1.1] text-white">
            Gear built for
            <span className="block pr-2 bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
              the long haul.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-gray-300">
            Clothing cut from durable fabric and sewn in small batches. No trends,
            no rush, just pieces that last season after season.
          </p>

          <div className="mt-10 flex">
            <Link
              to="/product"
              className="group flex items-center gap-3 rounded-full bg-white py-2 pl-8 pr-2 text-sm font-bold uppercase tracking-wider text-black shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Shop the collection
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition-colors duration-300 group-hover:bg-red-500">
                <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Floating contact button */}
      <a
        href="https://www.instagram.com/a.m.d_002?fqnt=YTc1MmplNGJ2ZXlz&utm_source=qr"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact us"
        className="fixed bottom-6 right-6 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-red-600 text-white shadow-2xl transition-transform duration-300 hover:scale-110"
      >
        <PhoneCall size={24} />
      </a>
    </div>
  )
}

export default Home