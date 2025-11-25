import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useMovies } from "../context/MovieContext";

export default function MovieDetail() {
  const { id } = useParams();
  const { allMovies } = useMovies();
  const movie = allMovies.find((m) => String(m.id) === String(id));

  if (!movie) return <div className="text-white p-8">Movie not found</div>;

  return (
    <div className="bg-bg text-white p-1 md:p-6">
      <Link to="/" className="text-blue-400 text-2xl inline-block mb-4"><i className="fa-solid fa-arrow-left"></i></Link>
      <div className="mt-2 md:flex gap-8 w-full">
        <img 
          src={movie.image} 
          alt={movie.title} 
          loading="lazy"
          className="w-full md:w-1/3 lg:w-2/3 object-cover rounded-lg md:h-[400px] lg:h-[500px]" 
        />
        <div className="flex-1 mt-6 md:mt-0">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-400 text-sm md:text-base mb-4">{movie.genre} • {movie.year}</p>
          <p className="mt-4 text-sm md:text-base leading-relaxed">{movie.description}</p>

          <div className="mt-6">
            <p className="text-yellow-400 text-sm md:text-base">⭐ Rating: {movie.rating}</p>
            <p className="mt-2 text-sm md:text-base">🎬 Director: {movie.director}</p>
          </div>

          <h3 className="mt-6 font-semibold text-lg md:text-xl">Cast</h3>
          <ul className="list-disc ml-6 text-gray-300 text-sm md:text-base mt-2">
            {(movie.casts || []).map((c, i) => <li key={i}>{c}</li>)}
          </ul>

          <h3 className="mt-6 font-semibold text-lg md:text-xl">Reviews</h3>
          <ul className="text-gray-300 text-sm md:text-base mt-2 space-y-2">
            {(movie.reviews || []).map((r, i) => <li key={i}><strong>{r.user}:</strong> {r.comment}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
