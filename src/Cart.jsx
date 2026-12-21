import Header from "./Components/Header"
import Footer from "./Components/Footer"
import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ShoppingCart, Trash2, ArrowRight } from "lucide-react"

const getCategoryName = (item) => item.category?.title || "Other"

// the logged-in user, saved by your login under the "user" key
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"))
  } catch {
    return null
  }
}

function Cart() {
  const navigate = useNavigate()

  // Gets product data from local storage and stores to cartLD.
  const [cartLD, setCartLD] = useState(
    () => JSON.parse(localStorage.getItem("cartData")) || []
  )

  useEffect(() => {
    localStorage.setItem("cartData", JSON.stringify(cartLD))
  }, [cartLD])

  // group duplicate products and count quantity
  const groupedCart = Object.values(
    cartLD.reduce(
      (acc, item) => ({
        ...acc,
        [item._id]: { ...item, quantity: (acc[item._id]?.quantity || 0) + 1 },
      }),
      {}
    )
  )

  const categories = [...new Set(groupedCart.map(getCategoryName))]

  // each category with its own products
  const sections = categories.map((category) => ({
    category,
    items: groupedCart.filter((p) => getCategoryName(p) === category),
  }))

  // Shows total price of products in cart.
  const grandTotal = cartLD.reduce((sum, item) => sum + Number(item.amount || 0), 0)
  const totalItems = groupedCart.reduce((total, p) => total + p.quantity, 0)

  // Removes one item from cart.
  const removeItem = (id) => {
    const removeIndex = cartLD.findIndex((item) => item._id === id)
    setCartLD(cartLD.filter((item, index) => index !== removeIndex))
  }

  // Sends the user and ALL cart products to the order page through local storage,
  // then empties the cart.
  const orderAll = () => {
    const user = getUser()
    if (!user) {
      navigate("/login") // change to your login route
      return
    }
    if (groupedCart.length === 0) return

    localStorage.setItem("userData", JSON.stringify({ user, products: groupedCart }))

    // empty the cart (local storage too, so it is cleared before the page changes)
    localStorage.setItem("cartData", JSON.stringify([]))
    setCartLD([])

    navigate("/order")
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header />

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 sm:px-6 py-10 sm:py-16">
        {/* Heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <h1 className="px-2 text-5xl sm:text-7xl font-black uppercase italic leading-none">
            <span className="text-black drop-shadow-[4px_4px_0_#d1d5db]">My</span>{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px black" }}>
              Cart
            </span>
          </h1>
          <div className="mt-4 h-1.5 w-24 rounded-full bg-black" />
          <p className="mt-4 text-gray-500">{cartLD.length} items in your cart</p>
        </div>

        {/* Empty cart */}
        {groupedCart.length === 0 && (
          <div className="flex flex-col items-center rounded-3xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
            <ShoppingCart size={48} className="text-gray-300" />
            <p className="mt-4 text-xl font-bold">Your cart is empty.</p>
            <Link
              to="/product"
              className="mt-6 rounded-full bg-black px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:scale-105"
            >
              Start shopping
            </Link>
          </div>
        )}

        {/* Products by category */}
        {sections.map(({ category, items }) => (
          <section key={category} className="mb-12">
            <div className="mb-5 flex items-center gap-4">
              <h2 className="text-2xl sm:text-3xl font-black uppercase italic">{category}</h2>
              <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                {items.reduce((total, p) => total + p.quantity, 0)} items
              </span>
              <div className="h-px flex-1 bg-black/20" />
            </div>

            <div className="flex flex-col gap-5">
              {items.map((product) => (
                <div
                  key={product._id}
                  className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-xl"
                >
                  {product.url ? (
                    <img
                      src={product.url}
                      alt={product.name}
                      className="h-56 w-full sm:w-52 shrink-0 rounded-xl bg-gray-100 object-contain"
                    />
                  ) : (
                    <div className="flex h-56 w-full sm:w-52 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
                      No image
                    </div>
                  )}

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-bold">{product.name}</h3>
                      <p className="text-2xl font-black">
                        ${(Number(product.amount || 0) * product.quantity).toFixed(2)}
                      </p>
                    </div>

                    <p className="mt-2 text-sm text-gray-500">{product.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                      <span className="rounded-full bg-gray-100 px-3 py-1.5">Size: {product.size}</span>
                      <span className="rounded-full bg-gray-100 px-3 py-1.5">Colour: {product.colour}</span>
                      <span className="rounded-full bg-gray-100 px-3 py-1.5">
                        Price: ${Number(product.amount || 0).toFixed(2)}
                      </span>
                      <span className="rounded-full bg-gray-100 px-3 py-1.5">Left: {product.stock}</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-5">
                      <span className="rounded-full bg-black px-5 py-2 text-sm font-bold text-white">
                        Qty: {product.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(product._id)}
                        className="flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-bold transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Order summary */}
        {groupedCart.length > 0 && (
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-black p-6 sm:p-8 text-white shadow-2xl sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                Grand total · {totalItems} items
              </p>
              <p className="mt-2 text-4xl font-black">${grandTotal.toFixed(2)}</p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/product"
                className="flex items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
              >
                Continue shopping
                <ArrowRight size={18} />
              </Link>

              <button
                type="button"
                onClick={orderAll}
                className="flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-bold uppercase tracking-wider text-black transition hover:scale-105 active:scale-95"
              >
                <ShoppingCart size={18} />
                Order Product
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Cart