import Header from "./Components/Header"
import Footer from "./Components/Footer"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { useState } from "react"
import { PostRequest } from "./httpAPI/OverallHttp"

function Order() {
  // Saved by the "Order Now" button or the cart: { user: {...}, products: [{...}, {...}] }
  const [orderData] = useState(
    () => JSON.parse(localStorage.getItem("userData")) || {}
  )

  // every product to order, each with its own quantity (never above its stock)
  const [items, setItems] = useState(() =>
    (orderData.products || []).map((p) => ({
      ...p,
      quantity: Math.min(Math.max(Number(p.quantity) || 1, 1), Number(p.stock) || 1),
    }))
  )
  const [contact, setContact] = useState("")
  const [error, setError] = useState("")
  const [placed, setPlaced] = useState(null) // list of orders saved in mongo db
  const [sending, setSending] = useState(false)

  const user = orderData.user

  const grandTotal = items.reduce(
    (sum, p) => sum + Number(p.amount || 0) * p.quantity,
    0
  )
  const totalItems = items.reduce((total, p) => total + p.quantity, 0)

  // Changes the quantity of one product. Min 1, max is the stock left.
  const changeQuantity = (id, e) => {
    const value = Number(e.target.value) || 1
    setItems(
      items.map((p) =>
        p._id === id
          ? { ...p, quantity: Math.min(Math.max(value, 1), Number(p.stock) || 1) }
          : p
      )
    )
  }

  // Adds every product to mongo db as its own order, later on displayed in trader dash board.
  const addOrders = async () => {
    setSending(true)
    try {
      const responses = await Promise.all(
        items.map((p) =>
          PostRequest("/order/create", {
            product: p._id,
            user: user?._id,
            amount: Number(p.amount || 0) * p.quantity,
            stock: p.quantity,
            colour: p.colour,
            size: p.size,
            contact: Number(contact),
            amount: Number(p.amount || 0) * p.quantity, // this product's price x quantity

          })
        )
      )

      localStorage.removeItem("userData")
      setPlaced(responses.map((res) => res.data))
      setContact("")
    } catch (error) {
      console.log("error adding order", error)
      setError(error.response?.data?.message || "Could not place the order. Try again.")
    }
    setSending(false)
  }

  // Forces user to put valid contact number.
  const placeOrder = (e) => {
    e.preventDefault()
    if (sending) return

    if (!/^[0-9]{7,15}$/.test(contact.trim())) {
      setError("Enter a valid phone number (digits only).")
      return
    }
    setError("")

    addOrders()
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />

      <main className="mx-auto w-full max-w-[700px] flex-1 px-4 sm:px-6 py-10 sm:py-16">
        {/* Nothing to order */}
        {!placed && items.length === 0 && (
          <div className="flex flex-col items-center rounded-3xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
            <p className="text-xl font-bold">No product selected.</p>
            <Link
              to="/product"
              className="mt-6 rounded-full bg-black px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:scale-105"
            >
              Start shopping
            </Link>
          </div>
        )}

        {/* Order form */}
        {!placed && items.length > 0 && (
          <form onSubmit={placeOrder} noValidate>
            {/* Heading */}
            <div className="mb-10 flex flex-col items-center text-center">
              <h1 className="px-2 text-5xl sm:text-7xl font-black uppercase italic leading-none">
                <span className="text-black drop-shadow-[4px_4px_0_#d1d5db]">Place</span>{" "}
                <span className="text-transparent" style={{ WebkitTextStroke: "2px black" }}>
                  Order
                </span>
              </h1>
              <div className="mt-4 h-1.5 w-24 rounded-full bg-black" />
            </div>

            {/* Products */}
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-black uppercase italic">Products</h2>
                <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                  {items.length}
                </span>
                <div className="h-px flex-1 bg-black/20" />
              </div>

              <div className="flex flex-col gap-4">
                {items.map((product) => {
                  const price = Number(product.amount || 0)
                  const maxQuantity = Number(product.stock) || 1

                  return (
                    <div
                      key={product._id}
                      className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-center gap-4">
                        {product.url ? (
                          <img
                            src={product.url}
                            alt={product.name}
                            className="h-24 w-24 shrink-0 rounded-xl bg-gray-100 object-contain"
                          />
                        ) : (
                          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-xs text-gray-400">
                            No image
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xl font-bold">{product.name}</p>
                          <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                            <span className="rounded-full bg-gray-100 px-3 py-1">
                              Colour: {product.colour}
                            </span>
                            <span className="rounded-full bg-gray-100 px-3 py-1">
                              Size: {product.size}
                            </span>
                          </div>
                        </div>
                        <p className="text-2xl font-black">${price.toFixed(2)}</p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                        <label
                          htmlFor={`stock-${product._id}`}
                          className="text-sm text-gray-500"
                        >
                          Total products purchased
                        </label>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-gray-400">{maxQuantity} left</span>
                          <input
                            id={`stock-${product._id}`}
                            type="number"
                            min="1"
                            max={maxQuantity}
                            value={product.quantity}
                            onChange={(e) => changeQuantity(product._id, e)}
                            className="w-20 rounded-xl border border-gray-300 px-3 py-2 text-center text-sm font-bold outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                          />
                          <span className="w-20 text-right text-sm font-bold">
                            ${(price * product.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Order details */}
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-black uppercase italic">Details</h2>
                <div className="h-px flex-1 bg-black/20" />
              </div>

              <dl className="divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white px-5 shadow-sm">
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-gray-500">User</dt>
                  <dd className="text-sm font-bold">{user?.fullName || "Guest"}</dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-gray-500">Total products purchased</dt>
                  <dd className="text-sm font-bold">{totalItems}</dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-gray-500">Amount</dt>
                  <dd className="text-sm font-bold">${grandTotal.toFixed(2)}</dd>
                </div>
                
              </dl>
            </div>

            {/* Contact */}
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-black uppercase italic">Contact</h2>
                <div className="h-px flex-1 bg-black/20" />
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <label htmlFor="contact" className="mb-1.5 block text-xs font-bold">
                  Phone number
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Your phone number"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10 ${
                    error ? "border-red-600" : "border-gray-300"
                  }`}
                />
                {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
              </div>
            </div>

            {/* Total + button */}
            <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-black p-6 sm:p-8 text-white shadow-2xl sm:flex-row">
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                  Grand total
                </p>
                <p className="mt-2 text-4xl font-black">${grandTotal.toFixed(2)}</p>
              </div>
              <button
                type="submit"
                disabled={sending}
                className="flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-bold uppercase tracking-wider text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:scale-100"
              >
                {sending ? "Placing order..." : "Place order"}
                <ArrowRight size={18} />
              </button>
            </div>

            <Link
              to="/product"
              className="mt-6 block text-center text-xs font-semibold text-gray-500 transition hover:text-black"
            >
              Continue shopping
            </Link>
          </form>
        )}

        {/* Order placed */}
        {placed && (
          <div className="flex flex-col items-center rounded-3xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
            <CheckCircle2 size={56} className="text-black" />
            <h1 className="mt-4 text-4xl sm:text-5xl font-black uppercase italic">Order placed</h1>
            <div className="mt-4 h-1.5 w-24 rounded-full bg-black" />
            <p className="mt-4 text-gray-500">
              {placed.length} order{placed.length > 1 ? "s" : ""} for $
              {placed.reduce((sum, o) => sum + Number(o.amount || 0), 0).toFixed(2)}.
              
            </p>
            <Link
              to="/product"
              className="mt-8 flex items-center gap-2 rounded-full bg-black px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:scale-105"
            >
              Continue shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Order