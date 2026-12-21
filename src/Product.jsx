import Header from "./Components/Header"
import Footer from "./Components/Footer"
import ProdSlider from "./ProdSlider"
import ProductScript from "./ProductScript"
import ProductData from "./ProductData"

function Product() {
  return (
    <div className="bg-white">
      <Header />
      <ProdSlider />

      {/* Products section */}
      <main className="relative py-14 sm:py-24">
        {/* Dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative">
          {/* Heading */}
          <div className="flex flex-col items-center px-4 text-center mb-12 sm:mb-20">
            <span className="rounded-full bg-black px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-white">
              Shop the collection
            </span>

            <h1 className="mt-6 px-2 text-5xl sm:text-7xl lg:text-8xl font-black uppercase italic leading-none">
              <span className="text-black drop-shadow-[4px_4px_0_#d1d5db]">
                Our
              </span>{" "}
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px black" }}
              >
                Products
              </span>
            </h1>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-black" />

            <p className="mt-5 max-w-xl text-sm sm:text-lg text-gray-600">
              Durable pieces made in small batches, ready for whatever you put them through.
            </p>
          </div>

          <ProductData />
          <ProductScript/>
        </div>
      </main>

      

      <Footer />
    </div>
  )
}

export default Product