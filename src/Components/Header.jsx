import { Link, NavLink, useNavigate } from "react-router-dom"
import { Home, UserRound, ShoppingCart, LogOut, LayoutDashboard } from "lucide-react"

function Header() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  const logOut = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    navigate("/login", { replace: true })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-3 sm:px-10 sm:py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-xl sm:text-3xl font-black italic tracking-[0.15em] transition-transform duration-300 hover:scale-105"
        >
          GH
          <span style={{ WebkitTextStroke: "1px white" }} className="text-transparent">
            OST
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2 rounded-full border border-white/10 bg-white/5 p-1">
          <NavLink
            to="/"
            aria-label="Home"
            className="flex items-center justify-center rounded-full px-2.5 py-2 sm:px-4 text-gray-300 transition-all duration-300 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
          >
            <Home size={20} />
          </NavLink>

          <NavLink
            to="/product"
            className="flex items-center justify-center rounded-full px-2.5 py-2 sm:px-4 text-[11px] sm:text-sm font-bold uppercase tracking-wider text-gray-300 transition-all duration-300 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
          >
            Products
          </NavLink>


            {user?.role === "user"&&(
              <NavLink
            to="/cart"
            aria-label="Cart"
            className="flex items-center justify-center rounded-full px-2.5 py-2 sm:px-4 text-gray-300 transition-all duration-300 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
          >
            <ShoppingCart size={20} />
          </NavLink>
            )}
          

          {/* Admin only */}
          {user?.role === "admin" && (
            <NavLink
              to="/traderpage"
              aria-label="Dashboard"
              className="flex items-center justify-center rounded-full px-2.5 py-2 sm:px-4 text-gray-300 transition-all duration-300 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
            >
              <LayoutDashboard size={20} />
            </NavLink>
          )}

          {/* Log out if logged in, otherwise log in */}
         {/* User Name and Logout */}
{user ? (
  <div className="flex items-center gap-2 sm:gap-3">

    <Link
      to="/profile"
      className="hidden sm:block text-sm font-semibold text-white transition hover:underline underline-offset-4"
    >
      {user.fullName}
    </Link>

    <button
      type="button"
      onClick={logOut}
      aria-label="Log out"
      title="Log out"
      className="flex items-center justify-center rounded-full px-2.5 py-2 sm:px-4 text-gray-300 transition-all duration-300 hover:bg-red-600 hover:text-white"
    >
      <LogOut size={20} />
    </button>

  </div>
) : (
  <NavLink
    to="/login"
    aria-label="Log in"
    className="flex items-center justify-center rounded-full px-2.5 py-2 sm:px-4 text-gray-300 transition-all duration-300 hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
  >
    <UserRound size={20} />
  </NavLink>
)}
        </nav>

      </div>
    </header>
  )
}

export default Header