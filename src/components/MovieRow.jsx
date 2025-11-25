import React from "react";
import MovieCard from "./MovieCard";

function MovieRow({ title, movies = [] }) {
  return (
    <section className="mb-6">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <div className="scroll-row scrollbar-hide">
        {movies.map((m) => (
          <div key={m.id} className="flex gap-6 w-60 md:w-64">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default React.memo(MovieRow);
