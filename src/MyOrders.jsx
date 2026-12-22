import { useState, useEffect } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { ShoppingCart, ArrowRight, Clock, CheckCircle2, XCircle } from "lucide-react"
import CustomerNav from "./Components/CustomerNav"
import { GetRequest } from "./httpAPI/OverallHttp"

function MyOrders() {
  const [Order, setOrder] = useState([])

  // Get all orders from Mongo DB.
  const getOrders = async () => {
    try {
      const response = await GetRequest("/order/find")
      setOrder([...response.data].reverse())
    } catch (err) {
      console.log("Error loading order data.", err)
    }
  }

  useEffect(() => {
    getOrders()
  }, [])

  const loggedUser = JSON.parse(localStorage.getItem("user"))

  // Filter orders by customer account
  const filteruser = Order.filter(
    (item) =>
      (item.user?.email || "").toLowerCase() ===
      (loggedUser?.email || "").toLowerCase()
  )

  // Total of all non-cancelled orders
  const grandTotal = filteruser
    .filter((item) => item.status !== "Cancelled")
    .reduce((sum, item) => sum + Number(item.product?.amount || 0), 0)

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-white">
      <CustomerNav />

      {/* Background (fixed behind everything) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Soft light gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100" />

        {/* Light dot grid, fading out toward the bottom */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,0,0,0.07) 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
          }}
        />

        {/* Pale blurred shapes */}
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-gray-200/60 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gray-300/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-gray-200/50 blur-3xl" />

        {/* Rotated outlined rings */}
        <div className="absolute -right-20 top-10 h-72 w-72 rotate-12 rounded-[3rem] border-2 border-black/5" />
        <div className="absolute -left-16 bottom-24 h-56 w-56 -rotate-12 rounded-full border-2 border-black/5" />

        {/* Giant outlined watermark */}
        <p
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[7rem] font-black uppercase italic leading-none text-transparent sm:text-[14rem]"
          style={{ WebkitTextStroke: "2px rgba(0,0,0,0.04)" }}
        >
          Orders
        </p>
      </div>

      

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 py-10 sm:px-6 sm:py-16">
        {/* Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <h1 className="px-2 text-5xl font-black uppercase italic leading-none sm:text-7xl">
            <span className="text-black drop-shadow-[4px_4px_0_#e5e7eb]">My</span>{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px black" }}>
              Order
            </span>
            <span className="text-black drop-shadow-[4px_4px_0_#e5e7eb]"> HISTORY</span>{" "}
          </h1>
          <div className="mt-4 h-1.5 w-24 rounded-full bg-black" />
          <p className="mt-4 text-gray-600">{filteruser.length} orders placed</p>
        </div>

        {/* Empty state */}
        {filteruser.length === 0 && (
          <div className="flex flex-col items-center rounded-3xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
            <ShoppingCart size={48} className="text-gray-300" />
            <p className="mt-4 text-xl font-bold">You have no orders yet.</p>
            <Link
              to="/product"
              className="mt-6 rounded-full bg-black px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:scale-105"
            >
              Start shopping
            </Link>
          </div>
        )}

        {/* Orders list */}
        {filteruser.length > 0 && (
          <section className="mb-12">
            <div className="mb-5 flex items-center gap-4">
              <h2 className="text-2xl font-black uppercase italic sm:text-3xl">
                Order history
              </h2>
              <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                {filteruser.length} items
              </span>
              <div className="h-px flex-1 bg-black/20" />
            </div>

            <div className="flex flex-col gap-5">
              {filteruser.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-xl sm:flex-row"
                >
                  {item.product?.url ? (
                    <img
                      src={item.product.url}
                      alt={item.product?.name}
                      className="h-56 w-full shrink-0 rounded-xl bg-gray-100 object-contain sm:w-52"
                    />
                  ) : (
                    <div className="flex h-56 w-full shrink-0 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400 sm:w-52">
                      No image
                    </div>
                  )}

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Order #{(item._id || "").slice(-6).toUpperCase()}
                        </p>
                        <h3 className="text-2xl font-bold">
                          {item.product?.name || "Product unavailable"}
                        </h3>
                      </div>
                      <p className="text-2xl font-black">
                        ${Number(item.product?.amount || 0).toFixed(2)}
                      </p>
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                      {item.product?.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                      {item.product?.size && (
                        <span className="rounded-full bg-gray-100 px-3 py-1.5">
                          Size: {item.product.size}
                        </span>
                      )}
                      {item.product?.colour && (
                        <span className="rounded-full bg-gray-100 px-3 py-1.5">
                          Colour: {item.product.colour}
                        </span>
                      )}
                      {item.createdAt && (
                        <span className="rounded-full bg-gray-100 px-3 py-1.5">
                          Date:{" "}
                          {new Date(item.createdAt).toLocaleDateString(undefined, {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold ${
                          item.status === "Delivered"
                            ? "bg-green-600 text-white"
                            : item.status === "Cancelled"
                            ? "bg-red-600 text-white"
                            : "bg-black text-white"
                        }`}
                      >
                        {item.status === "Delivered" ? (
                          <CheckCircle2 size={16} />
                        ) : item.status === "Cancelled" ? (
                          <XCircle size={16} />
                        ) : (
                          <Clock size={16} />
                        )}
                        {item.status || "Pending"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Summary */}
        {filteruser.length > 0 && (
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-black p-6 text-white shadow-2xl sm:flex-row sm:p-8">
            <div className="text-center sm:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                Total spent · {filteruser.length} orders
              </p>
              <p className="mt-2 text-4xl font-black">${grandTotal.toFixed(2)}</p>
            </div>

            <Link
              to="/product"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-bold uppercase tracking-wider text-black transition hover:scale-105 active:scale-95 sm:w-auto"
            >
              Continue shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </main>

      
    </div>
  )
}

export default MyOrders