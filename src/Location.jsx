function Location(){
    return(
        <>
         <div className="flex items-center justify-center">

                <h1 className="flex items-center justify-center text-5xl text-2xl  leading-[1.15] font-bold">LOCATIONS</h1>
            </div>

            
            
        <div className="pb-7 pt-7 flex items-center justify-center gap-6">

           
            


    <div className="group relative w-64 h-64 border rounded-xl overflow-hidden  ">

        
      <img
        src="img.jpg"
        alt="Sample"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
      />

      <p className="absolute inset-0 flex items-center justify-center p-4 text-center font-medium text-gray-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <h1>France</h1>
      </p>
    </div>


    <div className="group relative w-64 h-64 border rounded-xl overflow-hidden ">
      <img
        src="img.jpg"
        alt="Sample"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
      />

      <p className="absolute inset-0 flex items-center justify-center p-4 text-center font-medium text-gray-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <h1>France</h1>
      </p>
    </div>



    <div className="group relative w-64 h-64 border rounded-xl overflow-hidden ">
      <img
        src="img.jpg"
        alt="Sample"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
      />

      <p className="absolute inset-0 flex items-center justify-center p-4 text-center font-medium text-gray-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <h1>France</h1>
      </p>
    </div>
        </div>
  
        </>
    )
}
export default Location