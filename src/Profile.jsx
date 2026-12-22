import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {Pencil, Check, X, User, Mail, Lock, ShieldCheck, ArrowLeft, CheckCircle2, AlertCircle} from "lucide-react";

import CustomerNav from "./Components/CustomerNav";
import { PutRequest } from "./httpAPI/OverallHttp";

function Profile() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );

  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const startEdit = () => {
    setFullName(user.fullName || "");
    setEmail(user.email || "");
    setPassword("");
    setMessage({ type: "", text: "" });
    setEditing(true);
  }

  const cancelEdit = () => {
    setPassword("");
    setEditing(false);
  }

  const updateUser = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    try {
      const updated = { fullName, email };

      if (password.trim() !== "") {
        updated.password = password;
      }

      const response = await PutRequest(
        `/user/update/${user._id}`,
        updated
      );

      const newUser = {
        ...user,
        fullName,
        email,
        ...response.data
      }

      delete newUser.password;

      localStorage.setItem("user", JSON.stringify(newUser));

      setUser(newUser);
      setPassword("");
      setEditing(false);

      setMessage({
        type: "success",
        text: "Profile updated successfully",
      })
    } catch (error) {
      console.log("Error updating profile", error);

      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Failed to update profile",
      })
    }
  }

  return (
    <div className="relative isolate min-h-screen bg-white">

      {/* Background (fixed behind everything) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Soft light gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100" />

        {/* Light dot grid, fading out toward the bottom */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,0,0,0.07) 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 100%)",
          }}
        />

        {/* Pale blurred shapes */}
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-gray-200/60 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gray-300/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-gray-200/50 blur-3xl" />

        {/* Rotated outlined rings */}
        <div className="absolute -right-20 top-10 h-72 w-72 rotate-12 rounded-[3rem] border-2 border-black/5" />
        <div className="absolute -left-16 bottom-24 h-56 w-56 -rotate-12 rounded-full border-2 border-black/5" />

        {/* Giant outlined watermark */}
        <p
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[7rem] font-black uppercase italic leading-none text-transparent sm:text-[14rem]"
          style={{ WebkitTextStroke: "2px rgba(0,0,0,0.04)" }}
        >
          Profile
        </p>
      </div>

      {/* Sidebar Component */}
      <CustomerNav />

      {/* Main Profile Content */}
      <main className="md:ml-72 min-h-screen px-5 py-8 sm:px-8 lg:px-12 xl:px-16">

        <div className="w-full max-w-7xl mx-auto">

          {/* Page Heading */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
                Account Settings
              </p>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                My Profile
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Manage your personal information and account details.
              </p>
            </div>

            <Link
              to={user.role === "admin" ? "/traderPage" : "/"}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition hover:border-black hover:bg-black hover:text-white"
            >
              <ArrowLeft size={17} />
              {user.role === "admin" ? "Back to dashboard" : "Back to shop"}
            </Link>
          </div>

          {/* Profile Card */}
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">

            {/* Cover */}
            <div className="relative h-48 overflow-hidden bg-gradient-to-r from-black via-gray-800 to-gray-600 sm:h-60 lg:h-64">

              <div className="absolute -right-10 -top-16 h-72 w-72 rounded-full border-[35px] border-white/5" />
              <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-white/5" />
              <div className="absolute right-1/4 top-5 h-40 w-40 rounded-full bg-white/5 blur-2xl" />

              <div className="absolute bottom-6 left-8 sm:left-12">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                  GHOST SHOPPING
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-wider text-white sm:text-3xl">
                  PERSONAL ACCOUNT
                </h2>
              </div>

              {!editing && (
                <button
                  type="button"
                  onClick={startEdit}
                  className="absolute right-6 top-6 flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-black"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              )}
            </div>

            {/* User Information */}
            <div className="relative px-6 pb-8 sm:px-10 lg:px-14 pt-6">

              <div className="-mt-12 pt- flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-black text-4xl font-black text-white shadow-xl sm:h-28 sm:w-28 sm:text-5xl">
                {(user.fullName || "?").charAt(0).toUpperCase()}
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                      {user.fullName}
                    </h2>

                    <span className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      <ShieldCheck size={15} />
                      {user.role}
                    </span>
                  </div>

                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <Mail size={16} />
                    {user.email}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Account Status
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-bold text-green-700">
                    <CheckCircle2 size={17} />
                    Active Account
                  </p>
                </div>

              </div>
            </div>

            {/* Message */}
            {message.text && (
              <div
                role="status"
                className={`mx-6 mb-4 flex items-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold sm:mx-10 lg:mx-14 ${
                  message.type === "success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message.type === "success" ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <AlertCircle size={20} />
                )}
                {message.text}
              </div>
            )}

            {/* Profile Form */}
            <form
              onSubmit={updateUser}
              className="border-t border-gray-100 px-6 py-9 sm:px-10 lg:px-14 lg:py-12"
            >

              <div className="mb-8">
                <h3 className="text-xl font-black text-gray-900">
                  Personal Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Your account information and personal details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">

                {/* Full Name */}
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="fullName"
                    className="text-xs font-bold uppercase tracking-widest text-gray-500"
                  >
                    Full Name
                  </label>

                  {editing ? (
                    <div className="relative">
                      <User size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full rounded-2xl border-2 border-gray-200 bg-gray-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-black focus:bg-white"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm font-semibold text-gray-800">
                      <User size={19} className="text-gray-400" />
                      {user.fullName}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-3">
                  <label
                    htmlFor="email"
                    className="text-xs font-bold uppercase tracking-widest text-gray-500"
                  >
                    Email Address
                  </label>

                  {editing ? (
                    <div className="relative">
                      <Mail size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-2xl border-2 border-gray-200 bg-gray-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-black focus:bg-white"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm font-semibold text-gray-800">
                      <Mail size={19} className="text-gray-400" />
                      {user.email}
                    </div>
                  )}
                </div>

                {/* Role */}
                <div className="flex flex-col gap-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
                    Account Role
                  </p>

                  <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm font-semibold capitalize text-gray-800">
                    <ShieldCheck size={19} className="text-gray-400" />
                    {user.role}
                  </div>
                </div>

                {/* Password */}
                {editing && (
                  <div className="flex flex-col gap-3">
                    <label
                      htmlFor="password"
                      className="text-xs font-bold uppercase tracking-widest text-gray-500"
                    >
                      New Password
                    </label>

                    <div className="relative">
                      <Lock size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Leave blank to keep current password"
                        className="w-full rounded-2xl border-2 border-gray-200 bg-gray-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-black focus:bg-white"
                      />
                    </div>
                  </div>
                )}

              </div>

              {/* Buttons */}
              {editing && (
                <div className="mt-10 flex flex-col gap-4 border-t border-gray-100 pt-8 sm:flex-row sm:justify-end">

                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 px-8 py-4 text-sm font-bold transition hover:border-black hover:bg-gray-100"
                  >
                    <X size={18} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-black px-10 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-gray-800"
                  >
                    <Check size={18} />
                    Save Changes
                  </button>

                </div>
              )}

            </form>
          </div>

        </div>
      </main>

    </div>
  );
}

export default Profile