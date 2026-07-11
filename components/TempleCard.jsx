import { Link } from "react-router-dom";

function TempleCard({ temple }) {
  return (
    <Link to={`/temple/${temple.id}`}>

      <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300">

        <img
          src={temple.image}
          alt={temple.name}
          className="w-full h-72 object-cover"
        />

        <div className="p-5">

          <div className="flex justify-between">

            <h2 className="text-2xl font-bold">
              {temple.name}
            </h2>

            <span className="text-orange-500">
              ⭐ 4.8
            </span>

          </div>

          <p className="mt-2 text-gray-500">
            {temple.location}
          </p>

          <p className="mt-4 text-gray-700">
            {temple.description}
          </p>

          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full">
            View Temple
          </button>

        </div>

      </div>

    </Link>
  );
}

export default TempleCard;