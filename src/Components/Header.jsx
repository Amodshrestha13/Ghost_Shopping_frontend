import { useSyncExternalStore } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { Home, UserRound, ShoppingCart, LogOut, LogIn, LayoutDashboard, Package } from "lucide-react"

// Re-render when the user changes, in this tab ("auth-change") or another ("storage")
const subscribe = (callback) => {
  window.addEventListener("storage", callback)
  window.addEventListener("auth-change", callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener("auth-change", callback)
  }
}

// Logged in only with a saved user AND a token that hasn't expired
const getUserSnapshot = () => {
  try {
    const token = localStorage.getItem("token")
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
    const { exp } = JSON.parse(atob(base64))
    return exp * 1000 > Date.now() ? localStorage.getItem("user") : null
  } catch {
    return null // no token, or a broken one
  }
}

const parseUser = (raw) => {
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

const itemBase =
  "flex min-h-9 items-center justify-center rounded-full px-2 sm:px-4 py-2 text-gray-300 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"

const linkClass = `${itemBase} hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black`

function Header() {
  const navigate = useNavigate()
  const user = parseUser(useSyncExternalStore(subscribe, getUserSnapshot))

  const logOut = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    window.dispatchEvent(new Event("auth-change"))
    navigate("/login", { replace: true })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-4 lg:px-10">
        <Link
          to="/"
          className="shrink-0 text-lg sm:text-3xl font-black italic tracking-[0.1em] sm:tracking-[0.15em] transition-transform duration-300 hover:scale-105"
        >
          GH
          <span style={{ WebkitTextStroke: "1px white" }} className="text-transparent">
            OST
          </span>
        </Link>

        <nav className="flex min-w-0 items-center gap-0.5 sm:gap-2 rounded-full border border-white/10 bg-white/5 p-1">
          <NavLink to="/" aria-label="Home" title="Home" className={linkClass}>
            <Home size={20} />
          </NavLink>

          {/* Icon on phones, text from sm up */}
          <NavLink to="/product" aria-label="Products" title="Products" className={linkClass}>
            <Package size={20} className="sm:hidden" />
            <span className="hidden sm:inline text-sm font-bold uppercase tracking-wider">Products</span>
          </NavLink>

          {user?.role === "user" && (
            <NavLink to="/cart" aria-label="Cart" title="Cart" className={linkClass}>
              <ShoppingCart size={20} />
            </NavLink>
          )}

          {user?.role === "admin" && (
            <NavLink to="/traderpage" aria-label="Dashboard" title="Dashboard" className={linkClass}>
              <LayoutDashboard size={20} />
            </NavLink>
          )}

          {user ? (
            <>
              {/* Profile is now reachable on phones too */}
              <NavLink to="/profile" aria-label="Profile" title={user.fullName} className={linkClass}>
                <UserRound size={20} className="md:hidden" />
                <span className="hidden md:block max-w-40 truncate text-sm font-semibold">
                  {user.fullName}
                </span>
              </NavLink>

              <button
                type="button"
                onClick={logOut}
                aria-label="Log out"
                title="Log out"
                className={`${itemBase} hover:bg-red-600 hover:text-white`}
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
             <div className="relative">
    <NavLink to="/login" className={`${linkClass} gap-2 whitespace-nowrap`}>
      <span className="text-xs sm:text-sm font-bold">Log in</span>
      <LogIn size={20} className="hidden sm:block" />
    </NavLink>

    {/* notification: click it to close */}
    <div
  role="status"
  ref={(el) => {
    if (el) {
      setTimeout(() => {
        el.style.display = "none";
      }, 5000);
    }
  }}
  onClick={(e) => (e.currentTarget.style.display = "none")}
  className="absolute right-0 top-full z-50 mt-2 w-56 cursor-pointer rounded-lg bg-gray-900 px-3 py-2 text-sm text-white shadow-lg"
>
  Log in to purchase products and add items to cart.
</div>
  </div>
            
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
