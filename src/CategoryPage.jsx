
import { Tags, Plus, Search, Pencil, Trash2, Layers } from "lucide-react"
import TraderNav from "./Components/TraderNav";
import { useEffect, useState } from "react"
import axios from "axios"
import { DeleteRequest, GetRequest, PostRequest } from "./httpAPI/OverallHttp";


function CategoryPage() {

  const [category, setCategory] = useState([])
  const [title, setTitle] =useState("")
  const [ description, setDescription] = useState("")
// Gets category data from mongoDB.
  const getCategory = async ()=> {
    try{
      const response = await GetRequest('/category/find')
      setCategory([...response.data].reverse())
      

    }
    catch(err){
      console.log("error fetcing data", err)
    }
  }
  useEffect(()=>{
    getCategory()
  },[])
  
  // Shows total category.
  const totalCount = (category.length)

// Delets category.
  const deleteCategory = async (id) => {
    try{
      await DeleteRequest(`/category/delete/${id}`)
      getCategory()

    }
    catch(err){
      console.log("unable to delete",err)
    }
  }

  // Adds new category.
  const addCategory = async (e)=>{
    e.preventDefault()
    const newCategory=
    [{
      title: title, 
      description: description
    }]
    const res =await PostRequest("/category/create", newCategory)
    console.log("response", res.data.data) 
    

    setTitle(""),
    setDescription(""),
    getCategory()
  }




  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <TraderNav />

      {/* Main Dashboard Content */}
      <main className="min-w-0 flex-1">

        <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-8">

            <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
              <Layers size={15} />
              <span>Dashboard</span>
              <span>/</span>
              <span className="text-gray-700">Categories</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Category Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Organize, categorize and manage your product inventory.
            </p>

          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-4">

            {/* Left Column: Summary + Add Category */}
            <div className="space-y-6 xl:col-span-1">

              {/* Total Categories */}
              <div className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-2 hover:border-black hover:bg-gray-50 hover:shadow-xl">

                    <div className="flex items-center justify-between">

                      <div>
                        <p className="text-sm font-medium text-gray-500 transition-colors duration-300 group-hover:text-black">
                          Total Categories
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-gray-900 transition-transform duration-300 origin-left group-hover:scale-110">
                          {totalCount}
                        </h2>

                        <p className="mt-2 text-xs text-gray-400 transition-colors duration-300 group-hover:text-gray-600">
                          All product categories
                        </p>
                      </div>

                      <div className="rounded-2xl bg-gray-100 p-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-black">
                        <Tags
                          size={24}
                          className="text-gray-800 transition-colors duration-300 group-hover:text-white"
                        />
                      </div>

                    </div>

                  </div>

              {/* Add Category */}
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                {/* Form Header */}
                <div className="border-b border-gray-100 p-5">

                  <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-gray-100 p-3">
                      <Plus size={20} className="text-gray-800" />
                    </div>

                    <div>
                      <h2 className="font-bold text-gray-900">
                        Add Category
                      </h2>

                      <p className="mt-1 text-xs text-gray-400">
                        Create a new category
                      </p>
                    </div>

                  </div>

                </div>

                {/* Form Fields */}
                <div className="space-y-5 p-5">

                  {/* Category Name */}
                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Category Name
                    </label>

                    <input
                      type="text"
                      id="title"
                      name="title"
                      value={title}
                      onChange={(e)=>setTitle(e.target.value)}
                      placeholder="e.g. Electronics"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none transition focus:border-gray-500 focus:bg-white"
                    />

                  </div>

                  {/* Description */}
                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Description
                    </label>

                    <textarea
                      rows="4"
                      id="description"
                      name="description"
                      value={description}
                      onChange={(e)=>{setDescription(e.target.value)}}
                      placeholder="Enter category description..."
                      className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none transition focus:border-gray-500 focus:bg-white"
                    />

                  </div>

                  {/* Save Button */}
                  <button 
                  onClick={addCategory}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-800">

                    <Plus size={17} />
                    Save Category

                  </button>

                  <p className="text-center text-xs text-gray-400">
                    Add a new category to organize your products.
                  </p>

                </div>

              </div>

            </div>

            {/* Right Column: Category Directory */}
            <div className="md:col-span-2 xl:col-span-3">

              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                {/* Directory Header */}
                <div className="border-b border-gray-100 p-6">

                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <h2 className="text-lg font-bold text-gray-900">
                        Category Directory
                      </h2>

                      <p className="mt-1 text-sm text-gray-400">
                        Manage your existing categories.
                      </p>
                    </div>

                    <span className="whitespace-nowrap rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
                      {totalCount} Categories
                    </span>

                  </div>

                 

                </div>

                {/* Category List */}
                <div className="divide-y divide-gray-100">

                  {category.map((item) => (

                    <div
                      key={item._id}
                      className="px-6 py-6 transition hover:bg-gray-50"
                    >

                      <div className="flex items-center justify-between gap-4">

                        {/* Category Details */}
                        <div className="flex min-w-0 items-center gap-4">

                          <div className="shrink-0 rounded-xl bg-gray-100 p-3">
                            <Tags size={20} className="text-gray-700" />
                          </div>

                          <div className="min-w-0">

                            <h3 className="text-sm font-semibold text-gray-900">
                              {item.title}
                            </h3>

                            <p className="mt-1 text-xs leading-5 text-gray-500">
                              {item.description}
                            </p>

                          </div>

                        </div>

                        {/* Actions */}
                        <div className="flex shrink-0 items-center gap-2">

                         

                          <button 
                          onClick={()=> deleteCategory(item._id)}
                          className="rounded-lg p-2.5 text-gray-400 transition hover:bg-red-50 hover:text-red-600">
                            <Trash2 size={17} />
                          </button>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 bg-gray-50 px-6 py-4">

                  <p className="text-xs text-gray-500">
                    Showing {totalCount} categories
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default CategoryPage
