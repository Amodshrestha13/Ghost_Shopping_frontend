import HomeData from "./HomeData"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

function Home2() {
  return (
    <div className="products relative overflow-hidden bg-white py-8 sm:py-12">
      {/* Dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(0,0,0,0.15) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Soft corner shadows */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-black/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-black/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          

          <h1 className="mt-6 px-2 text-6xl sm:text-8xl md:text-9xl font-black uppercase italic tracking-tight leading-none transition-transform duration-300 hover:scale-105">
            <span className="text-black drop-shadow-[4px_4px_0_#d1d5db]">
              Gear
            </span>{" "}
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "2px black" }}
            >
              Up
            </span>
          </h1>

          <div className="mt-2 h-1.5 w-24 rounded-full bg-black" />

          <p className="mt-5 max-w-xl text-sm sm:text-lg text-gray-600">
            Soft where it counts, strong where it matters. Clothing built to be worn hard.
          </p>
        </div>

        {/* Products */}
        <HomeData />

        {/* Button */}
        <div className="mt-10 sm:mt-14 flex justify-center">
          <Link
            to="/product"
            className="group flex items-center gap-3 rounded-full bg-black py-2 pl-8 pr-2 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
          >
            See more products
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
              <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Home2