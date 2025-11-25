import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movies/${movie.id}`}>
      <div className="movie-card w-60 md:w-64">
        <img 
          src={movie.image} 
          alt={movie.title} 
          loading="lazy"
          className="w-full h-56 md:h-64 object-cover rounded-t-lg"
        />
        <div className="p-3">
          <div className="font-bold text-lg truncate">{movie.title}</div>
          <div className="text-sm text-gray-400 line-clamp-2">{movie.description}</div>
          <div className="text-yellow-400 mt-2">⭐ {movie.rating}</div>
        </div>
      </div>
    </Link>
  );
}

export default React.memo(MovieCard);
