
import { Pen, Search, Trash2, ShoppingBag, ArrowUpRight, CircleCheck, Clock, CircleX} from "lucide-react"
import TraderNav from "./Components/TraderNav"
import { useState, useEffect } from "react"
import axios from "axios"
import { DeleteRequest, GetRequest, PutRequest } from "./httpAPI/OverallHttp"

export default function OrderManagement() {

  const [Order, setOrder] = useState([])
  const [inputName, setInputName] = useState("")

  // Get all orders from Mongo DB.
  const getOrders = async () => {
    try {
      const response = await GetRequest(
        "/order/find"
      )

      setOrder([...response.data].reverse())
    }
    catch (err) {
      console.log("Error loading order data.", err)
    }
  }

  useEffect(() => {
    getOrders()
  }, [])

  // Filter orders by customer name
  const filteruser = Order.filter((item) =>
    (item.user?.fullName || "")
      .toLowerCase()
      .includes(inputName.trim().toLowerCase())
  )

  // Delete order
  const deleteOrder = async (id) => {
    try {
      await DeleteRequest(
        `/order/delete/${id}`
      )

      getOrders()
    }
    catch (error) {
      console.log("Error deleting order", error)
    }
  }

  // Update order status (Pending / Delivered)
const updateStatus = async (id, newStatus) => {
  // Update the UI immediately
  setOrder((prev) =>
    prev.map((o) => (o._id === id ? { ...o, status: newStatus } : o))
  )

  try {
    await PutRequest(`/order/update/${id}`, {
      status: newStatus,
    })
  } catch (error) {
    console.log("Error updating order status", error)
    getOrders() // roll back to what the database has
  }
}

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">

        <TraderNav />

        <main className="min-w-0 flex-1">

          <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-10">

            {/* Page Heading */}
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                  Dashboard / Management
                </p>

                <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
                  Product Orders Management
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                  Manage and monitor your customer orders in one place.
                </p>
              </div>

            </div>

            {/* Statistics */}
<div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
              {/* Total Orders */}
              <div className="group flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-lg">
                <div>
                  <p className="text-sm font-semibold text-gray-500">Total Orders</p>
                  <h2 className="mt-3 text-3xl font-extrabold text-black lg:text-4xl">{Order.length}</h2>
                  <p className="mt-3 flex items-center gap-1 text-xs font-semibold text-gray-600">
                    <ArrowUpRight size={15} className="shrink-0" /> Orders received
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl bg-gray-100 p-3 text-gray-800 transition group-hover:bg-black group-hover:text-white">
                  <ShoppingBag size={24} />
                </div>
              </div>

              {/* Delivered Orders */}
              <div className="group flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-500 hover:shadow-lg">
                <div>
                  <p className="text-sm font-semibold text-gray-500">Delivered</p>
                  <h2 className="mt-3 text-3xl font-extrabold text-black lg:text-4xl">
                    {Order.filter((item) => item.status?.toLowerCase() === "delivered").length}
                  </h2>
                  <p className="mt-3 text-xs font-semibold text-green-600">Successfully completed</p>
                </div>
                <div className="shrink-0 rounded-2xl bg-green-100 p-3 text-green-700 transition group-hover:bg-green-600 group-hover:text-white">
                  <CircleCheck size={24} />
                </div>
              </div>

              {/* Pending Orders */}
              <div className="group flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-lg">
                <div>
                  <p className="text-sm font-semibold text-gray-500">Pending</p>
                  <h2 className="mt-3 text-3xl font-extrabold text-black lg:text-4xl">
                    {Order.filter((item) => item.status?.toLowerCase() === "pending").length}
                  </h2>
                  <p className="mt-3 text-xs font-semibold text-amber-600">Awaiting delivery</p>
                </div>
                <div className="shrink-0 rounded-2xl bg-amber-100 p-3 text-amber-700 transition group-hover:bg-amber-500 group-hover:text-white">
                  <Clock size={24} />
                </div>
              </div>
              {/* Cancelled Orders */}
            <div className="group flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:shadow-lg">
              <div>
                <p className="text-sm font-semibold text-gray-500">Cancelled</p>
                <h2 className="mt-3 text-3xl font-extrabold text-black lg:text-4xl">
                  {Order.filter((item) => item.status?.toLowerCase() === "cancelled").length}
                </h2>
                <p className="mt-3 text-xs font-semibold text-red-600">Orders cancelled</p>
              </div>
              <div className="shrink-0 rounded-2xl bg-red-100 p-3 text-red-700 transition group-hover:bg-red-600 group-hover:text-white">
                <CircleX size={24} />
              </div>
            </div>

            </div>

            {/* Orders Directory */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

              {/* Directory Header */}
              <div className="border-b border-gray-100 p-5 sm:p-6">

                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                  <div>
                    <h2 className="text-xl font-bold text-black">
                      Orders
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      View and manage your customers' orders.
                    </p>
                  </div>

                  {/* Search */}
                  <div className="relative w-full lg:w-72">

                    <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                    <input
                      type="search"
                      placeholder="Search customers..."
                      value={inputName}
                      onChange={(e) => setInputName(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-black focus:bg-white"
                    />

                  </div>

                </div>

              </div>

              {/* Orders Table */}
              <div className="overflow-x-auto">

                <table className="w-full min-w-[1100px] text-left">

                  <thead className="bg-gray-50">

                    <tr className="text-xs font-bold uppercase tracking-wider text-gray-500">

                      <th className="px-6 py-4">Customer Name</th>
                      <th className="px-6 py-4">Email Address</th>
                      <th className="px-6 py-4">Number of Products</th>
                      <th className="px-6 py-4">Product Name</th>
                      <th className="px-6 py-4">Colour</th>
                      <th className="px-6 py-4">Size</th>
                      <th className="px-6 py-4">Total Amount</th>
                      <th className="px-6 py-4">Contact Number</th>
                      <th className="px-6 py-4 text-center">Status</th>
                      <th className="px-6 py-4 text-center">Delete</th>

                    </tr>

                  </thead>

                  <tbody>

                    {filteruser.length > 0 ? (

                      filteruser.map((item) => (

                        <tr
                          key={item._id}
                          className="border-t border-gray-100 transition duration-200 hover:bg-gray-50"
                        >

                          {/* Customer Name */}
                          <td className="px-6 py-5">

                            <div className="flex items-center gap-3">

                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white shadow-sm">
                                {(item.user?.fullName || "U")
                                  .charAt(0)
                                  .toUpperCase()}
                              </div>

                              <div>
                                <p className="font-bold text-gray-900">
                                  {item.user?.fullName || "Unknown"}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                  {item.user?.role}
                                </p>
                              </div>

                            </div>

                          </td>

                          {/* Email */}
                          <td className="px-6 py-5 text-sm text-gray-600">
                            {item.user?.email || "N/A"}
                          </td>

                          {/* Number of Products */}
                          <td className="px-6 py-5 text-sm text-gray-600">
                            {item.stock || 1}
                          </td>

                          {/* Product Name */}
                          <td className="px-6 py-5 text-sm font-medium text-gray-900">
                            {item.product?.title || item.product?.name || "N/A"}
                          </td>

                          {/* Colour */}
                          <td className="px-6 py-5 text-sm text-gray-600">
                            {item.color || item.colour || "N/A"}
                          </td>

                          {/* Size */}
                          <td className="px-6 py-5 text-sm text-gray-600">
                            {item.size || "N/A"}
                          </td>
                          {/* Total Amount */}
                          <td className="px-6 py-5 text-sm text-gray-600">
                            {item.amount || "N/A"}$
                          </td>

                          {/* Phone Number */}
                          <td className="px-6 py-5 text-sm text-gray-600">
                            {item.contact || "N/A"}
                          </td>

                          {/* Status */}
                       <td className="px-6 py-5 text-center">
                          <select
                            value={item.status || "Pending"}
                            onChange={(e) => updateStatus(item._id, e.target.value)}
                            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold outline-none transition ${
                              item.status === "Delivered"
                                ? "border-green-200 bg-green-50 text-green-700"
                                : item.status === "Cancelled"
                                ? "border-red-200 bg-red-50 text-red-700"
                                : "border-yellow-200 bg-yellow-50 text-yellow-700"
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>

                          {/* Delete */}
                          <td className="px-6 py-5 text-center">

                            <button
                              type="button"
                              onClick={() => deleteOrder(item._id)}
                              aria-label="Delete order"
                              className="rounded-xl border border-gray-200 p-2.5 text-gray-500 transition duration-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td
                          colSpan="9"
                          className="px-6 py-12 text-center text-sm text-gray-400"
                        >
                          No orders found.
                        </td>
                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

              {/* Table Footer */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-6 py-5 text-sm text-gray-500 sm:flex-row">

                <p>
                  Showing{" "}
                  <span className="font-bold text-black">
                    {filteruser.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-black">
                    {Order.length}
                  </span>{" "}
                  customers' orders
                </p>

                <p className="font-medium text-gray-400">
                  Order Management
                </p>

              </div>

            </div>

          </div>

        </main>

      </div>
    </>
  );
}
