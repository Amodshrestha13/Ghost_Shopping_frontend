
import {Calendar, PackageCheck, ChartPie, Plus, Search, Trash2, Pencil} from "lucide-react";
import axios from "axios";
import { useState, useEffect } from "react";
import TraderNav from "./Components/TraderNav";
import { DeleteRequest, GetRequest } from "./httpAPI/Productshttp"
import { PostRequest } from "./httpAPI/Productshttp"
import { PutRequest } from "./httpAPI/Productshttp"

function TraderPage() {

  const [showForm, setShowForm] = useState(false)
  const[product, setProduct] = useState([])
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState([]);
  const [name, setName] = useState("");
  const [colour, setColour] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const [selectedCategory, setSelectedCategory] =useState("")
  const [inputName, setInputName] =useState("")
  const [editingId, setEditingId] = useState(null)
  const token = localStorage.getItem("token")
  const authConfig = { headers: { Authorization: `Bearer ${token}` } }


  // Gets category data from Mongo DB.
  const getCategory = async ()=> {
    try{
      const response = await axios.get('http://localhost:8000/category/find')
      setCategory(response.data.data)
      

    }
    catch(err){
      console.log("error fetcing data", err)
    }
  }
  useEffect(()=>{
    getCategory()
  },[])


// Gets product data from Mongo DB.
  const getProduct = async () => {
    try{
                const response = await GetRequest("/product/find")
                
                setProduct([...response.data].reverse())
            }
            catch(error){
                console.log("error fetching data", error)
            }
            
    
  }
        useEffect(() => {
            getProduct()
        }, [])


  // Add product
  const addProduct = async()=> {
    try{
      const newProduct={
      name:name,
      description: description,
      category: selectedCategory ,
      amount: amount,
      stock: stock,
      colour: colour,
      url: image,
      size: size
    }
    const res = await PostRequest("/product/create",newProduct,authConfig)
    console.log(res.data)
    setAmount("")
    setSelectedCategory("")
    setName("")
    setImage("")
    setColour("")
    setSize("")
    setStock("")
    setDescription("")
    setShowForm(false)
    getProduct()


  }
    catch(err){
      console.log("failed to add product", err)
    }
  }


  // Edit option in admin pannel for products.
  const editProduct =(product) =>{
    setEditingId(product._id)
    setName(product.name)
    setDescription(product.description)
    setSelectedCategory(product.category?._id || product.category || "")
    setAmount(product.amount)
    setStock(product.stock)
    setColour(product.colour)
    setImage(product.url)
    setSize(product.size)
    setShowForm(true)
  }

  const updateProduct = async () =>{
    try{
      const update={
        name,
        description,
        category: selectedCategory,
        amount :parseFloat(amount),
        stock,
        colour,
        url:image,
        size
      }

      await PutRequest(`/product/update/${editingId}` ,update, authConfig)
      await getProduct()
      setEditingId("")
      resetForm()
      

    }
    catch(err){
      console.log("error updating product", err)
    }
  }
  const resetForm = () => {
  setEditingId(null)
  setName("")
  setDescription("")
  setSelectedCategory("")
  setAmount("")
  setStock("")
  setColour("")
  setImage("")
  setSize("")
  setShowForm(false)
}


  const handleSubmit = () => (editingId ? updateProduct() : addProduct())

  //delete products
  const deleteProduct = async(id)=>{
    try{
      await DeleteRequest(`/product/delete/${id}`,authConfig)
      getProduct()

    }
    catch(err)
    {
      console.log("erorr while deleating product", err)
    }
  }




// Search bar filterd products according to name.
  const filteredProducts = product.filter((item) =>
    (item.name || "")
      .toLowerCase()
      .includes(inputName.trim().toLowerCase())
  )

  // Total amount in category count.
  const totalAmount = product.reduce(
    (sum, item) => sum + Number(item.amount || 0) * Number(item.stock || 0),
    0
  )


  // Monthly amount in category card.
  const now = new Date()
  
const monthlyValue = product
  .filter((item) => {
    const created = new Date(item.createdAt)
    return (
      created.getMonth() === now.getMonth() &&
      created.getFullYear() === now.getFullYear()
    )
  })
  .reduce((sum, item) => sum + Number(item.amount || 0), 0)


  //Category count in summary card.
  const categoryCount = new Set(
  product.map((item) => item.category?._id).filter(Boolean)
).size

  


  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <TraderNav />

      {/* Main Dashboard Content */}
      <main className="min-w-0 flex-1">

        <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-10">

          {/* Page Heading */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                Trader Dashboard
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
                Product Management
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Manage your products and organize your inventory.
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-gray-800"
            >
              <Plus size={19} />
              Add Product
            </button>

          </div>

          {/* Summary Cards */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

  {/* Total Product Value */}
  <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-black hover:bg-gray-50 hover:shadow-xl">

    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-black">
          Total Product Value
        </p>

        <h2 className="mt-3 text-2xl font-extrabold text-black transition-transform duration-300 group-hover:scale-110 origin-left">
          ${totalAmount.toFixed(2)}
        </h2>
      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 transition-all duration-300 group-hover:bg-black group-hover:scale-110">
        <ChartPie size={24} className="text-black transition-colors duration-300 group-hover:text-white" />
      </div>
    </div>

    <p className="mt-4 text-xs text-gray-400 transition-colors duration-300 group-hover:text-gray-600">
      Combined value of all products
    </p>
  </div>


  {/* Monthly Value */}
  <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-black hover:bg-gray-50 hover:shadow-xl">

    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-black">
          Monthly Value
        </p>

        <h2 className="mt-3 text-2xl font-extrabold text-black transition-transform duration-300 group-hover:scale-110 origin-left">
          ${monthlyValue.toFixed(2)}
        </h2>
      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 transition-all duration-300 group-hover:bg-black group-hover:scale-110">
        <Calendar size={24} className="text-black transition-colors duration-300 group-hover:text-white" />
      </div>
    </div>

    <p className="mt-4 text-xs text-gray-400 transition-colors duration-300 group-hover:text-gray-600">
      Monthly product overview
    </p>
  </div>


  {/* Total Products */}
  <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-black hover:bg-gray-50 hover:shadow-xl">

    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-black">
          Total Products
        </p>

        <h2 className="mt-3 text-2xl font-extrabold text-black transition-transform duration-300 group-hover:scale-110 origin-left">
          {product.length}
        </h2>
      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 transition-all duration-300 group-hover:bg-black group-hover:scale-110">
        <PackageCheck size={24} className="text-black transition-colors duration-300 group-hover:text-white" />
      </div>
    </div>

    <p className="mt-4 text-xs text-gray-400 transition-colors duration-300 group-hover:text-gray-600">
      Products in your inventory
    </p>
  </div>


  {/* Total Categories */}
  <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-black hover:bg-gray-50 hover:shadow-xl">

    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-black">
          Total Categories
        </p>

        <h2 className="mt-3 text-2xl font-extrabold text-black transition-transform duration-300 group-hover:scale-110 origin-left">
          {categoryCount}
        </h2>
      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 transition-all duration-300 group-hover:bg-black group-hover:scale-110">
        <ChartPie size={24} className="text-black transition-colors duration-300 group-hover:text-white" />
      </div>
    </div>

    <p className="mt-4 text-xs text-gray-400 transition-colors duration-300 group-hover:text-gray-600">
      Different product categories
    </p>
  </div>

</div>

          {/* Product Directory */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            {/* Directory Heading */}
            <div className="border-b border-gray-200 p-5 sm:p-6">

              <h2 className="text-xl font-bold text-black">
                Product Inventory
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                View, search, filter, and manage your products.
              </p>

              {/* Search and Filter */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">

                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                  <input
                    onChange={(e)=>setInputName(e.target.value)}
                    value={inputName}
                    type="text"
                    placeholder="Search products by name..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-black focus:bg-white"
                  />
                </div>

                

              </div>
            </div>

            {/* Product Display Table */}
            <div className="overflow-x-auto">

              <div className="min-w-[1050px]">

                {/* Table Header */}
                <div className="grid grid-cols-[0.7fr_1.4fr_1.8fr_1fr_1fr_0.6fr_0.7fr_0.8fr_0.6fr] gap-3 bg-gray-50 px-5 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">

                  <span>Image</span>
                  <span>Name</span>
                  <span>Description</span>
                  <span>Category</span>
                  <span>Colour</span>
                  <span>Size</span>
                  <span>Stock</span>
                  <span className="text-right">Amount</span>
                  <span className="text-center pl-5">Action</span>

                </div>

                {/* Product Rows */}
                {filteredProducts.length > 0 ? (
                      filteredProducts.map((item) => (
                        <div
                          key={item._id}
                          className="grid grid-cols-[0.7fr_1.4fr_1.8fr_1fr_1fr_0.6fr_0.7fr_0.8fr_0.6fr] items-center gap-3 border-t border-gray-100 px-5 py-4 text-sm transition hover:bg-gray-50"
                        >
                          <img
                            src={item.url || "https://picsum.photos/seed/fallback/100/100"}
                            alt={item.name}
                            className="h-12 w-12 rounded-xl border border-gray-200 object-cover"
                          />

                          <span className="font-semibold text-gray-900">{item.name}</span>

                          <p className="truncate text-gray-500" title={item.description}>
                            {item.description}
                          </p>

                          <span className="w-fit rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700">
                            {item.category?.title || "No category"}
                          </span>

                          <div className="flex items-center gap-2">
                            <span
                              className="h-4 w-4 rounded-full border border-gray-300"
                              style={{ backgroundColor: item.colour }}
                            />
                            <span className="text-gray-600">{item.colour}</span>
                          </div>

                          <span className="font-medium text-gray-700">{item.size}</span>

                          <span
                            className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                              Number(item.stock) <= 5
                                ? "bg-red-100 text-red-700"
                                : Number(item.stock) <= 15
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {item.stock ?? 0}
                          </span>

                          <span className="text-right font-bold text-black">
                            ${Number(item.amount || 0).toFixed(2)}
                          </span>


                          <div className="flex justify-center gap-2 pl-5">
                            <button
                              type="button"
                              onClick={()=> editProduct(item)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                            >
                              <Pencil size={17} />
                            </button>
                            

                          <div className="flex justify-center">
                            <button
                              type="button"
                              onClick={() => deleteProduct(item._id)}
                              aria-label="Delete product"
                              className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                          <PackageCheck size={30} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800">No products found</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          Try changing your search or category filter.
                        </p>
                      </div>
                    )}

              </div>
            </div>

            {/* Table Footer */}
            <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-5 py-4 text-sm text-gray-500 sm:flex-row sm:items-center">

              <p>
                Showing{" "}
                <span className="font-semibold text-black">
                  {product.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-black">
                  {product.length}
                </span>{" "}
                products
              </p>

              <p className="font-medium text-gray-400">
                Product Management
              </p>
            </div>

          </div>
        </div>

        {/* Add Product Form */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4">

            <div className="flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[90vh] sm:max-w-2xl sm:rounded-3xl">

              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5 sm:px-7">
                <div>
                  <h2 className="text-xl font-bold text-black">
                    Add New Product
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Enter the details of your product below.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-black"
                  aria-label="Close form"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-5 sm:grid-cols-2 sm:p-7">

                <div className="sm:col-span-2">
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
                    Product Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter product name"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="amount" className="mb-2 block text-sm font-semibold text-gray-700">
                    Amount
                  </label>

                  <input
                    id="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="stock" className="mb-2 block text-sm font-semibold text-gray-700">
                    Stock Quantity
                  </label>

                  <input
                    id="stock"
                    type="number"
                    min="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="Items available"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="mb-2 block text-sm font-semibold text-gray-700">
                    Category
                  </label>

                  <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"

                    >
                      <option value="">Select category</option>
                      {category.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                </div>

                <div>
                  <label htmlFor="colour" className="mb-2 block text-sm font-semibold text-gray-700">
                    Colour
                  </label>

                  <input
                    id="colour"
                    type="text"
                    value={colour}
                    onChange={(e) => setColour(e.target.value)}
                    placeholder="e.g. Black, White, Navy"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="size" className="mb-2 block text-sm font-semibold text-gray-700">
                    Size
                  </label>

                  <select
                    id="size"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
                  >
                    <option value="" disabled>Select size</option>
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="description" className="mb-2 block text-sm font-semibold text-gray-700">
                    Description
                  </label>

                  <input
                    id="description"
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter product description"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="image" className="mb-2 block text-sm font-semibold text-gray-700">
                    Product Image URL
                  </label>

                  <input
                    id="image"
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://example.com/product.jpg"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-black focus:bg-white"
                  />
                </div>

              </div>

              {/* Modal Footer */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                  <Plus size={18} />
                  {editingId ? "Save changes" : "Add product"}
                </button>

              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );  
}

export default TraderPage
