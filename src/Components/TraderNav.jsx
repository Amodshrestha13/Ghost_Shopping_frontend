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

  const linkClass =
    "group flex items-center justify-center gap-3 rounded-2xl p-3 text-sm font-semibold text-gray-400 outline-none transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white aria-[current=page]:bg-white aria-[current=page]:text-black aria-[current=page]:shadow-lg aria-[current=page]:shadow-white/10 md:justify-start md:px-4"

  return (
    <aside className="sticky top-0 flex h-dvh w-[4.5rem] shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-black px-3 text-white md:w-64 md:px-4">

      {/* Logo */}
      <div className="border-b border-white/10 pt-6 pb-5 text-center md:px-2 md:text-left">
        <Link to="/" aria-label="GHOST home" className="text-xl font-black italic md:text-3xl md:tracking-[0.15em]">
          GH
          <span className="hidden text-transparent md:inline" style={{ WebkitTextStroke: "1px white" }}>
            OST
          </span>
        </Link>
        <p className="mt-1 hidden text-xs text-gray-400 md:block">Trader Dashboard</p>
      </div>

      {/* User */}
      <div
        title={userName}
        className="mt-5 flex items-center justify-center gap-3 md:justify-start md:rounded-2xl md:border md:border-white/10 md:bg-gradient-to-br md:from-white/10 md:to-transparent md:p-3"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg font-black uppercase text-black ring-4 ring-white/10">
          {userName.charAt(0)}
        </div>
        <div className="hidden min-w-0 md:block">
          <p className="truncate text-sm font-bold">{userName}</p>
          <p className="text-xs capitalize text-gray-400">{user?.role || "Not logged in"}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 pt-6">
        {[
          { to: "/traderPage", label: "Products", Icon: Package },
          { to: "/categoryPage", label: "Categories", Icon: Tags },
          { to: "/customerManagement", label: "Customers", Icon: Users },
          { to: "/orderManagement", label: "Orders", Icon: ShoppingCart },
        ].map(({ to, label, Icon }) => (
          <NavLink key={to} to={to} aria-label={label} title={label} className={linkClass}>
            <Icon size={20} className="shrink-0 transition group-hover:scale-110" />
            <span className="hidden md:inline">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Log out */}
      <button
        type="button"
        onClick={logOut}
        aria-label="Log out"
        title="Log out"
        className="mt-auto mb-5 flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-white/20 py-3 text-sm font-bold transition hover:border-red-600 hover:bg-red-600"
      >
        <LogOut size={18} />
        <span className="hidden md:inline">Log out</span>
      </button>
    </aside>
  )
}

export default TraderNav