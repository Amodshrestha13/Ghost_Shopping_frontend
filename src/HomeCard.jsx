import { Link } from "react-router-dom"

function BikeCard({ image }) {
  return (
    <div className="flex flex-col h-[50rem] bg-white border-4 overflow-hidden">
      <Link to="/product#hoodies" className="block flex-1 min-h-80 font-bold text-sm text-white">
        <img
          src={image}
          alt="images"
          className="w-full h-full object-cover block"
        />
      </Link>
    </div>
  )
}

export default BikeCard