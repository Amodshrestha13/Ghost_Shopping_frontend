import { useState, useEffect } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { GetRequest } from "./httpAPI/Productshttp"

function NewArrival() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await GetRequest("/product/find")
        setProducts(response.data.data)
      } catch (error) {
        console.log("error fetching data", error)
      }
    }
    getProducts()
  }, [])

  // 4 most recently added products
  const newProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)

  return (
    <section className="relative overflow-hidden bg-black py-14 sm:py-24 text-white">
      {/* Soft glows */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-black">
            Just dropped
          </span>
          <h2 className="mt-5 px-2 text-4xl sm:text-6xl md:text-7xl font-black uppercase italic leading-none">
            New{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px white" }}>
              Arrivals
            </span>
          </h2>
          <div className="mt-4 h-1.5 w-24 rounded-full bg-white" />
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map((item, index) => (
            <Link
              to="/product"
              key={item._id}
              className={`group relative block h-96 overflow-hidden rounded-3xl bg-white transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(255,255,255,0.2)] ${
                index % 2 === 1 ? "lg:mt-10" : ""
              }`}
            >
              {item.url ? (
                <img
                  src={item.url}
                  alt={item.name}
                  className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-gray-400">
                  No image
                </div>
              )}

              {/* Dark fade for readable text */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent" />

              <span className="absolute left-4 top-3 text-5xl font-black italic text-black/15">
                0{index + 1}
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-black px-3 py-1 text-xs font-bold tracking-widest text-white">
                NEW
              </span>

              {/* Name and price */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <h3 className="text-xl font-black uppercase italic leading-tight">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-lg font-bold text-gray-300">
                    ${Number(item.amount || 0).toFixed(2)}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View all */}
        <div className="mt-14 flex justify-center">
          <Link
            to="/product"
            className="group flex items-center gap-2 rounded-full border border-white/30 px-8 py-3 text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-black"
          >
            View all products
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NewArrival