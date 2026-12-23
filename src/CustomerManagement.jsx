import { Users, Search, Trash2, MapPin, Mail, Phone, UserRound, UserPlus, Pen } from "lucide-react"
import TraderNav from "./Components/TraderNav"
import { useEffect, useState } from "react"
import axios from "axios"
import { DeleteRequest, GetRequest, PostRequest, PutRequest } from "./httpAPI/OverallHttp"

function CustomerManagement() {
  const[user, setUser] =useState([])
  const[inputName, setInputName] =useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("user")
  const [fullName, setFullName] = useState("")
  const [editingId, setEditingId] = useState(null)


// Gets customer data from MongoDB.
  const getCostomer =async()=>{
    try{
      const response =await GetRequest('/user/find')
      setUser([...response.data].reverse())
    }
    catch(err){
      console.log("error loadind customer data.",err)
    }
  }
   useEffect(() => {
            getCostomer()
        }, [])
// Filters user/customer according to their name.
 const filteruser = user.filter((item) =>
  (item.fullName || "")
    .toLowerCase()
    .includes(inputName.trim().toLowerCase())
)

//  Adds new user.
 const addAcc = async (e) => {
  e.preventDefault()

  const newUser = {
    fullName: fullName,
    email: email,
    password: password,
    role: role
  }

  try {
    const res = await PostRequest(
      "/user/create",
      newUser
    )

    console.log("response", res.data)


    // Clear form fields
    setFullName("")
    setEmail("")
    setPassword("")
    setRole("user")

    // Refresh customer list
    getCostomer()

  }
  catch (error) {
    const errorMessage =
      error.response?.data?.message || "Error creating account"

    console.log(errorMessage)
    setMessage(errorMessage)
  }
}

// Responsible for editing user data.
const editUser = (user) => {
  setEditingId(user._id)
  setFullName(user.fullName || "")
  setEmail(user.email || "")
  setPassword("")
  setRole(user.role || "user")
}

const updateUser = async () => {
  try {
    const updated = {
      fullName,
      email,
      role
    }

    // Include password only if a new password was entered
    if (password.trim() !== "") {
      updated.password = password
    }

    await PutRequest(`/user/update/${editingId}`,
      updated)

    await getCostomer()
    resetUserForm()

    setMessage("Customer updated successfully")

  } catch (error) {
    console.log("Error updating customer", error)
  }
}

const resetUserForm = () => {
  setFullName("")
  setEmail("")
  setPassword("")
  setRole("user")
  setEditingId(null)
}
// Checks if the event if for adding new user or editing the existing user's data.
const handleSubmit = (e) => {
  e.preventDefault()

  if (editingId) {
    updateUser()
  } else {
    addAcc(e)
  }
}
//Delets the existing users account.
const deleteUser = async (id) => {
  try {
    await DeleteRequest(`/user/delete/${id}`)
    getCostomer()
  }
  catch (error) {
    console.log("error deleting user", error)
  } 
}


  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <TraderNav />

      {/* Main Dashboard Content */}
      <main className="min-w-0 flex-1">

        <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-10">

          {/* Page Heading */}
          <div className="mb-8">

            

            <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              Customer Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your customers.
            </p>

          </div>

          {/* Total Customers + Add Customer Form */}
          <div className="mb-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

            {/* Total Customers */}
            <div className="lg:col-span-1">

  <div className="group flex min-h-[180px] items-center justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-black hover:bg-gray-50 hover:shadow-xl">

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-1 lg:grid-cols-1">

  <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-5 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
    <p className="text-sm font-semibold text-white/80">Total Customers</p>
    <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
      {user.filter((item) => item.role === "user").length}
    </h2>
  </div>

  <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-5 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
    <p className="text-sm font-semibold text-white/80">Total Admins</p>
    <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
      {user.filter((item) => item.role === "admin").length}
    </h2>
  </div>

  <div className="rounded-2xl bg-gradient-to-br from-gray-800 to-black p-5 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
    <p className="text-sm font-semibold text-white/80">Total Users</p>
    <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
      {user.length}
    </h2>
  </div>

</div>

  </div>

</div>

            {/* Add Customer Form */}
            
<div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:col-span-2">

  {/* Form Heading */}
  <div className="flex items-center gap-4 border-b border-gray-200 px-6 py-5">

    <div className="rounded-xl bg-black p-3 text-white">
      <UserPlus className="h-5 w-5" />
    </div>

    <div>
      <h2 className="text-xl font-bold text-black">
        Add New Customer
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Register a new user account.
      </p>
    </div>

  </div>

  {/* Form Fields */}
  <div className="p-6">

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

      {/* Full Name */}
      <label className="block text-sm font-semibold text-gray-700">
        Full Name

        <div className="relative mt-2">

          <UserRound className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter full name"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white"
          />

        </div>
      </label>

      {/* Email */}
      <label className="block text-sm font-semibold text-gray-700">
        Email Address

        <div className="relative mt-2">

          <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@gmail.com"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white"
          />

        </div>
      </label>

      {/* Password */}
      <label className="block text-sm font-semibold text-gray-700">
        Password

        <div className="relative mt-2">

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white"
          />

        </div>
      </label>

      {/* Role */}
      <label className="block text-sm font-semibold text-gray-700">
        User Role

        <div className="relative mt-2">

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
          >
            <option value="user">Customer</option>
            <option value="admin">Admin</option>
          </select>

        </div>
      </label>

    </div>

    {/* Submit Button */}
    <div className="mt-6 flex justify-end border-t border-gray-100 pt-5">

      <button
        onClick={handleSubmit}
        type="button"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 sm:w-auto"
      >
        <UserPlus className="h-4 w-4" />
        {editingId ? "Update Customer" : "Add Customer"}
      </button>

    </div>

  </div>

</div>


          </div>

          {/* Customer Directory */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

  {/* Directory Header */}
  <div className="border-b border-gray-200 p-6">

    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

      <div>
        <h2 className="text-xl font-bold text-black">
          Customer Directory
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          View and manage all your registered customers.
        </p>
      </div>

      {/* Search */}
      <div className="relative">

        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

        <input
          type="search"
          placeholder="Search customers..."
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-black focus:bg-white sm:w-64"
        />

      </div>

    </div>

  </div>

  {/* Customer Table */}
  <div className="overflow-x-auto">

    <table className="w-full min-w-[650px] text-left">

      <thead className="bg-gray-50">
  <tr className="text-xs font-bold uppercase tracking-wider text-gray-500">

    <th className="px-6 py-4">Customer Name</th>
    <th className="px-6 py-4">Email Address</th>
    <th className="px-6 py-4">Role</th>
    <th className="px-6 py-4 text-center">Edit</th>
    <th className="px-6 py-4 text-center">Delete</th>

  </tr>
</thead>

      <tbody>

  {filteruser.length > 0 ? (
    filteruser.map((item) => (

      <tr
        key={item._id}
        className="border-t border-gray-100 transition hover:bg-gray-50"
      >

        {/* Customer Name */}
        <td className="px-6 py-5">
          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
              {item.fullName?.charAt(0).toUpperCase()}
            </div>

            <p className="font-bold text-gray-900">
              {item.fullName}
            </p>

          </div>
        </td>

        {/* Email */}
        <td className="px-6 py-5 text-sm text-gray-600">
          {item.email}
        </td>

        {/* Role */}
        <td className="px-6 py-5 text-sm text-gray-600">
          {item.role}
        </td>

        {/* Edit */}
        <td className="px-6 py-5 text-center">
          <button
            type="button"
            aria-label="Edit customer"
            onClick={() => editUser(item)}
            className="rounded-lg border border-gray-200 p-2.5 text-gray-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <Pen className="h-4 w-4" />
          </button>
        </td>

        {/* Delete */}
        <td className="px-6 py-5 text-center">
          <button
            type="button"
            aria-label="Delete customer"
            onClick={() => deleteUser(item._id)}
            className="rounded-lg border border-gray-200 p-2.5 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </td>

      </tr>

    ))
  ) : (

    <tr>
      <td colSpan="4" className="px-6 py-10 text-center text-sm text-gray-400">
        No customers found.
      </td>
    </tr>

  )}

</tbody>

    </table>

  </div>

  {/* Table Footer */}
  <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-6 py-4 text-sm text-gray-500 sm:flex-row">

    <p>
      Showing {filteruser.length} of {user.length} customers
    </p>

    <p className="font-medium text-gray-400">
      Customer Management
    </p>

  </div>

</div>

        </div>

      </main>

    </div>
  )
}

export default CustomerManagement
