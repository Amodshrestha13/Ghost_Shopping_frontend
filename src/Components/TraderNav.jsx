import { Link, NavLink, useNavigate } from "react-router-dom"
import { Package, Tags, Users, LogOut, ShoppingCart } from "lucide-react"

function TraderNav() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))
  const userName = user?.fullName || user?.name || user?.email || "Guest"

  const logOut = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    navigate("/login", { replace: true })
  }

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col overflow-y-auto bg-black px-4 text-white sm:px-6">

      {/* Logo */}
      <div className="border-b border-white/10 px-2 pt-8 pb-6">
        <Link to="/" className="text-3xl font-black italic tracking-[0.15em]">
          GH
          <span className="text-transparent" style={{ WebkitTextStroke: "1px white" }}>
            OST
          </span>
        </Link>
        <p className="mt-1 text-xs text-gray-400">Trader Dashboard</p>
      </div>

      {/* User */}
      <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg font-black uppercase text-black">
          {userName.charAt(0)}
        </div>
        <div className="min-w-0">
            {/* //username */}
          <p className="truncate text-sm font-bold" title={userName}>{userName}</p>
          <p className="text-xs capitalize text-gray-400">{user?.role || "Not logged in"}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 pt-6">
        <NavLink
          to="/traderPage"
          className="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-bold text-gray-400 transition hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
        >
          <Package size={20} />
          PRODUCTS
        </NavLink>

        <NavLink
          to="/categoryPage"
          className="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-bold text-gray-400 transition hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
        >
          <Tags size={20} />
          CATEGORIES
        </NavLink>

        <NavLink
          to="/customerManagement"
          className="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-bold text-gray-400 transition hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
        >
          <Users size={20} />
          CUSTOMERS
        </NavLink>
        <NavLink
          to="/orderManagement"
          className="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-bold text-gray-400 transition hover:bg-white/10 hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black"
        >
          <ShoppingCart size={20} />
          ORDERS
        </NavLink>
      </nav>

      {/* Log out */}
      <button
        type="button"
        onClick={logOut}
        className="mt-auto mb-6 flex items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm font-bold uppercase transition hover:border-red-600 hover:bg-red-600"
      >
        <LogOut size={18} />
        Log out
      </button>
    </aside>
  )
}

export default TraderNav