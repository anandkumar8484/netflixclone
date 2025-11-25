import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const MovieContext = createContext();
export const useMovies = () => useContext(MovieContext);

export function MovieProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [allMovies, setAllMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("/api/movies.json")
      .then((r) => r.json())
      .then((data) => {
        const cats = data.categories || [];
        setCategories(cats);
        const flat = cats.flatMap((c) =>
          (c.movies || []).map((m) => ({ ...m, categoryId: c.id, categoryTitle: c.title }))
        );
        setAllMovies(flat);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredCategories = useMemo(() => {
    if (!searchTerm.trim()) return categories;
    const q = searchTerm.toLowerCase();
    return categories
      .map((cat) => ({
        ...cat,
        movies: (cat.movies || []).filter((m) => {
          const title = (m.title || "").toLowerCase();
          const genre = (m.genre || "").toLowerCase();
          const desc = (m.description || "").toLowerCase();
          const year = m.year ? String(m.year) : "";
          return title.includes(q) || genre.includes(q) || desc.includes(q) || year.includes(q);
        }),
      }))
      .filter((c) => (c.movies || []).length > 0);
  }, [categories, searchTerm]);

  return (
    <MovieContext.Provider
      value={{ categories, filteredCategories, allMovies, loading, searchTerm, setSearchTerm }}
    >
      {children}
    </MovieContext.Provider>
  );
}
