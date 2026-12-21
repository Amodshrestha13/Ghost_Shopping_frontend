import { useState, useEffect } from "react";
import Hoodie from './assets/hoodie.jpg'
import Rp from './assets/rp.jpg'
import Sht from './assets/shts.jpg'

function ProdSlider(){
    const slides = [
  Hoodie,
  Rp,
  Sht,
];

const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  // Autoplay every 4 seconds (resets whenever the slide changes)
  useEffect(() => {
    const id = setTimeout(next, 4000);
    return () => clearTimeout(id);
  }, [index]);

    return(
        <>
        <div className="flex justify-center bg-cover bg-center h-[320px] sm:h-[500px] lg:h-[700px]">
            <div className="relative w-full h-full overflow-hidden">
      {/* Slide track */}
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((src, i) => (
<img key={i} src={src} alt={`Slide ${i + 1}`} className="w-full h-full shrink-0 object-cover object-top" />        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-1 sm:p-2 text-white hover:bg-black/60"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-1 sm:p-2 text-white hover:bg-black/60"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 sm:bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 sm:gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
        </div>
         
        </>
    )
}
export default ProdSlider
