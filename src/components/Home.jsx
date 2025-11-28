import { Link } from "react-router-dom";
import { tours } from "../data/tours";

export default function Home() {
  return (
    <div className="w-full bg-white py-10 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-8">Популярные направления</h2>

      <div className="grid grid-cols-3 gap-4 w-full max-w-6xl px-4">
        {tours.map((tour) => (
          <div
            key={tour.id}
            className="overflow-hidden rounded-2xl shadow-md h-56"
          >
            <Link to={`/tour/${tour.id}`}>
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
