function ProductScript() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 text-center">
      <span className="rounded-full bg-black px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-white">
        Why Ghost
      </span>

      <h2 className="mt-6 text-3xl sm:text-5xl md:text-6xl font-black uppercase italic leading-tight">
        <span className="block text-black">Gear built for</span>
        <span
          className="block pr-2 text-transparent drop-shadow-[3px_3px_0_#d1d5db]"
          style={{ WebkitTextStroke: "2px black" }}
        >
          All Seasons
        </span>
      </h2>

      <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-black" />

      <p className="mt-6 text-sm sm:text-lg leading-relaxed text-gray-600">
        Rugged shirts, pants and hoodies made for hard wear and unpredictable weather.
        Heavyweight fabrics, strong stitching and an easy fit keep you comfortable from
        the first mile to the last.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-wider">
        <span className="rounded-full border-2 border-black bg-white px-5 py-2 transition-colors duration-300 hover:bg-black hover:text-white">
          Heavyweight fabric
        </span>
        <span className="rounded-full border-2 border-black bg-white px-5 py-2 transition-colors duration-300 hover:bg-black hover:text-white">
          Strong stitching
        </span>
        <span className="rounded-full border-2 border-black bg-white px-5 py-2 transition-colors duration-300 hover:bg-black hover:text-white">
          Easy fit
        </span>
      </div>
    </div>
  )
}

export default ProductScript