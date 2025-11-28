import { useParams, Link } from "react-router-dom";
import { tours } from "../data/tours";

export default function Tour() {
  const { id } = useParams();
  const tour = tours.find((t) => t.id === Number(id));

  if (!tour) {
    return <h2 className="text-center mt-10">Тур не найден</h2>;
  }

  return (
    <div className="w-full bg-[#f5f7fa] min-h-screen pb-20">

      {/* Back button */}
      <div className="max-w-[1220px] mx-auto px-4 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm bg-white px-4 py-2 rounded-md shadow hover:bg-gray-100 transition"
        >
          <span className="text-xl">←</span> На главную
        </Link>
      </div>

      {/* Image */}
      <div className="max-w-[1220px] mx-auto px-4">
        <div className="w-full rounded-xl overflow-hidden shadow">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-[380px] object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1220px] mx-auto px-4 mt-6 bg-white p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-4">{tour.title}</h1>

        {tour.description.split("\n").map((p, i) => (
          <p key={i} className="text-[15px] text-gray-700 leading-relaxed mb-4">
            {p.trim()}
          </p>
        ))}
      </div>
    </div>
  );
}
