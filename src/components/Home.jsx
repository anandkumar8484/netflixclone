import React from "react";
import { useMovies } from "../context/MovieContext";
import MovieRow from "./MovieRow";

export default function Home() {
  const { filteredCategories, loading } = useMovies();

  if (loading) return <div className="text-white p-8">Loading movies...</div>;
  if (!filteredCategories || filteredCategories.length === 0)
    return <div className="text-white p-8">No movies found.</div>;

  return (
    <div>
      {filteredCategories.map((c) => (
        <MovieRow key={c.id} title={c.title} movies={c.movies} />
      ))}
    </div>
  );
}
