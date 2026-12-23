import { Link } from "react-router-dom"

function HomeCard({ image, title = "Ride collection", to = "/product#hoodies" }) {
  return (
    <Link
      to={to}
      className="group relative block h-[32rem] md:h-[50rem] overflow-hidden rounded-4xl
                 border-4 border-black
                 bg-neutral-900 shadow-lg transition-shadow duration-500 hover:shadow-2xl
                 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-lime-400"
    >
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out
                   group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </Link>
  )
}

export default HomeCard