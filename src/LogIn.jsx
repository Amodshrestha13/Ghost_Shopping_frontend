import { useState } from "react"
import axios from "axios"
import { Link, useNavigate } from "react-router-dom"
import { Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft } from "lucide-react"
import {  PostRequest } from "./httpAPI/OverallHttp"

function LogIn() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const res = await PostRequest("/user/login", { email, password })
      console.log("login response:", res)

      setMessage(res.message)

      localStorage.setItem("token", res.token)
      localStorage.setItem("user", JSON.stringify(res.user))
      window.dispatchEvent(new Event("auth-change"))


      // admins go to the product management page, everyone else goes home
      if (res.user.role === "admin") {
        navigate("/trader")
      } else {
        navigate("/")
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Error logging in"
      console.log(errorMessage)
      setMessage(errorMessage)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[url('../public/homeimg.png')] bg-cover bg-center bg-no-repeat bg-scroll px-4 py-16 sm:bg-fixed">
      <style>{`
        @keyframes rise {
          from { opacity: 0; transform: translateY(40px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .rise { animation: rise 0.7s ease-out backwards; }
        @media (prefers-reduced-motion: reduce) { .rise { animation: none; } }
      `}</style>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="rise relative w-full max-w-md">
        {/* Floating logo */}
        <div className="absolute -top-10 left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white/30 bg-black text-3xl font-black italic text-white shadow-2xl">
          G
        </div>

        <form
          onSubmit={handleLogin}
          className="rounded-[2rem] border border-white/20 bg-black/40 px-6 pb-8 pt-16 text-white shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:px-10"
        >
          {/* Heading */}
          <div className="mb-8 text-center">
            <h1 className="px-2 text-4xl font-black uppercase italic leading-tight sm:text-5xl">
              Welcome
            </h1>
            <p className="mt-2 text-sm text-white/60">Log in to your Ghost account</p>
          </div>

          {/* Email */}
          <div className="group relative mb-4">
            <Mail size={18} className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/50 group-focus-within:text-black" />
            <input
              type="email"
              aria-label="Email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-full border border-white/20 bg-white/10 py-3.5 pl-11 pr-4 text-base outline-none transition-all duration-300 placeholder:text-white/50 focus:bg-white focus:text-black focus:placeholder:text-gray-400 focus:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
            />
          </div>

          {/* Password */}
          <div className="group relative">
            <Lock size={18} className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/50 group-focus-within:text-black" />
            <input
              type={showPassword ? "text" : "password"}
              aria-label="Password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-full border border-white/20 bg-white/10 py-3.5 pl-11 pr-12 text-base outline-none transition-all duration-300 placeholder:text-white/50 focus:bg-white focus:text-black focus:placeholder:text-gray-400 focus:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-white/50 group-focus-within:text-black"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="mb-6 mt-3 text-right">
            <a href="#" className="text-sm text-white/70 hover:text-white hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Log in button with shine */}
          <button
            type="submit"
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white py-3.5 text-sm font-black uppercase tracking-[0.2em] text-black shadow-lg transition-all duration-300 hover:scale-[1.03] active:scale-95"
          >
            <span className="absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-black/10 transition-all duration-700 group-hover:left-[120%]" />
            Log In
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          {message && (
            <p role="status" className="mt-4 rounded-full bg-white/10 px-4 py-2 text-center text-sm">
              {message}
            </p>
          )}

          <p className="mt-6 text-center text-sm text-white/60">
            New to Ghost?{" "}
            <Link to="/SignIn" className="font-bold text-white hover:underline">
              Sign up
            </Link>
          </p>

          <Link
            to="/"
            className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-white/50 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Go back home
          </Link>
        </form>
      </div>
    </div>
  )
}

export default LogIn