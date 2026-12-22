import { useState, useEffect } from "react"
import axios from "axios"
import { ShoppingCart, Search, X } from "lucide-react"
import { useNavigate, Link } from "react-router-dom"
import { GetRequest } from "./httpAPI/Productshttp"

function ProductData() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [cartProd, setCartProd] = useState(
    () => JSON.parse(localStorage.getItem("cartData")) || []
  )
  const [notice, setNotice] = useState("")

  // filter state
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  
  

  const getCategoryName = (item) => item.category?.title || "Other"

  // hides the notification after 2.5 seconds
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(""), 2500)
    return () => clearTimeout(timer)
  }, [notice])

  // gets products from mongo db
useEffect(() => {
  const getProducts = async () => {
    try {
      const response = await GetRequest("/product/find")

      console.log("Products:", response.data)

      setProducts([...response.data].reverse())

    } catch (error) {
      console.log("Error fetching data:", error)
    }
  }

  getProducts()
}, [])

  useEffect(() => {
    localStorage.setItem("cartData", JSON.stringify(cartProd))
  }, [cartProd])

  const addCart = (item) => {
    setCartProd([...cartProd, item])
    setNotice(`${item.name} added to cart`)
  }

  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user"))
    } catch {
      return null
    }
  }

  const orderProduct = (item) => {
    const user = getUser()
    if (!user) {
      navigate("/login")
      return
    }
    localStorage.setItem("userData", JSON.stringify({ user, products: [item] }))
    navigate("/order")
  }

  // unique category names for the filter buttons
  const categories = [...new Set((products || []).map(getCategoryName))]

  // search + category filter -> one flat list
  const filteredProducts = products.filter(
    (item) =>
      (activeCategory === "All" || getCategoryName(item) === activeCategory) &&
      (item.name || "").toLowerCase().includes(search.trim().toLowerCase())
  )

  const clearFilters = () => {
    setSearch("")
    setActiveCategory("All")
  }

  const filterButton = (label) =>
    `rounded-full border-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
      activeCategory === label
        ? "border-black bg-black text-white"
        : "border-gray-300 bg-white text-black hover:border-black"
    }`

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 pb-10 sm:px-6">
      {/* Notification */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-2xl bg-black px-5 py-3 text-sm font-bold text-white shadow-2xl"
        >
          <span>{notice}</span>
          <Link to="/cart" className="underline underline-offset-4">
            View cart
          </Link>
        </div>
      )}

      {/* Search + category filters */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name..."
            className="w-full rounded-full border-2 border-gray-300 py-3 pl-11 pr-11 text-sm outline-none transition focus:border-black"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className={filterButton("All")}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={filterButton(category)}
            >
              {category}
            </button>
          ))}
          <span className="ml-auto rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
            {filteredProducts.length} items
          </span>
        </div>
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg font-bold">No products found</p>
          <p className="mt-1 text-sm text-gray-500">
            Try a different search or category.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-full border-2 border-black bg-black px-6 py-2 text-sm font-bold text-white transition hover:bg-white hover:text-black"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Product grid (flat, no sections) */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {filteredProducts.map((item) => (
          <div
            key={item._id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-black hover:shadow-2xl"
          >
            {/* Image */}
            <div className="relative h-72 overflow-hidden bg-gray-100">
              {item.url ? (
                <img
                  src={item.url}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-gray-400">
                  No image
                </div>
              )}

              {/* Stock badge (top-left) */}
              <span
                className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                  item.stock > 0 ? "bg-white text-black shadow" : "bg-black text-white"
                }`}
              >
                {item.stock > 0 ? `${item.stock} left` : "Sold out"}
              </span>

              {/* Category badge (top-right) */}
              <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-black shadow">
                {getCategoryName(item)}
              </span>
            </div>

            {/* Details */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold leading-tight">{item.name}</h3>
                <p className="shrink-0 text-xl font-black">
                  ${Number(item.amount || 0).toFixed(2)}
                </p>
              </div>

              <p
                className="mt-3 line-clamp-2 text-sm leading-relaxed text-gray-500"
                title={item.description}
              >
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-gray-100 px-3 py-1.5">Size: {item.size}</span>
                <span className="rounded-full bg-gray-100 px-3 py-1.5">Colour: {item.colour}</span>
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => addCart(item)}
                  disabled={!(item.stock > 0)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-black bg-black px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95 disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-300 disabled:text-white"
                >
                  <ShoppingCart size={18} />
                  {item.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>

                <button
                  type="button"
                  onClick={() => orderProduct(item)}
                  disabled={!(item.stock > 0)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-black bg-black px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-black active:scale-95 disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-300 disabled:text-white"
                >
                  <ShoppingCart size={18} />
                  {item.stock > 0 ? "Order Product" : "Out of Stock"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductData