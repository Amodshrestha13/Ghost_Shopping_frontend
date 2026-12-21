import { Link } from "react-router-dom"
import { ArrowUp } from "lucide-react"

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      {/* Soft glow */}
      <div className="absolute -top-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8 pt-14 pb-6">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">

          {/* Logo and tagline */}
          <div>
            <h2 className="text-4xl font-black italic tracking-[0.15em]">
              GH
              <span style={{ WebkitTextStroke: "1px white" }} className="text-transparent">
                OST
              </span>
            </h2>
            <p className="mt-3 max-w-xs text-sm text-gray-400">
              Gear built for the long haul. Made slowly, made to last.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm font-bold uppercase tracking-wider text-gray-400">
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            <Link to="/product" className="transition-colors hover:text-white">Products</Link>
            <Link to="/cart" className="transition-colors hover:text-white">Cart</Link>
            <Link to="/profile" className="transition-colors hover:text-white">Profile</Link>
          </nav>

          {/* Back to top */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-all duration-300 hover:bg-white hover:text-black"
          >
            <ArrowUp size={20} className="transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>

        {/* Bottom line */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © 2017–2026 Ghost, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer