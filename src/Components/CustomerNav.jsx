
import { Link, useLocation } from "react-router-dom";
import {
  User,
  Package,
  Home,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

function CustomerNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "My Orders", path: "/myOrders", icon: Package },
    { name: "Edit Profile", path: "/profile", icon: User }
  ];

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden bg-black text-white flex items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-bold tracking-widest">
          GHOST<span className="text-gray-500">.</span>
        </Link>

        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col bg-black text-white border-r border-gray-800 z-50">

        {/* Logo */}
        <div className="px-8 py-8 border-b border-gray-800">
          <Link to="/" className="text-2xl font-bold tracking-widest">
            GHOST<span className="text-gray-500">.</span>
          </Link>
          <p className="text-xs text-gray-500 mt-2 tracking-widest">
            CUSTOMER PANEL
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-8 space-y-3">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg transition ${
                  active
                    ? "bg-white text-black font-semibold"
                    : "text-gray-400 hover:bg-gray-900 hover:text-white"
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-8 py-5 border-t border-gray-800">
          <p className="text-xs text-gray-500">
            GHOST SHOPPING
          </p>
        </div>
      </aside>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black text-white p-6">
          <div className="flex justify-between items-center mb-10">
            <Link to="/" className="text-2xl font-bold tracking-widest">
              GHOST<span className="text-gray-500">.</span>
            </Link>

            <button onClick={() => setMenuOpen(false)}>
              <X size={25} />
            </button>
          </div>

          <nav className="space-y-4">
            {navLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3 rounded-lg ${
                    location.pathname === item.path
                      ? "bg-white text-black font-semibold"
                      : "text-gray-300 hover:bg-gray-900"
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </>
  )
}

export default CustomerNav;
