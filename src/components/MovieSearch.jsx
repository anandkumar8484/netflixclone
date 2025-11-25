import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoSearchSharp } from "react-icons/io5";

function useDebounce(value, delay = 220) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

function MovieSearch({ movies = [], onSearch = () => { } }) {
  const [query, setQuery] = useState("");
  const deb = useDebounce(query);
  const [results, setResults] = useState([]);
  const [active, setActive] = useState(-1);
  const ref = useRef(null);
  const [listOpen, setListOpen] = useState(false);
  const [listening, setListening] = useState(false);

  const [recent, setRecent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("recentSearches") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!deb.trim()) {
      setResults([]);
      setListOpen(false);
      return;
    }
    const s = deb.toLowerCase();
    const r = movies
      .filter((m) => {
        const title = (m.title || "").toLowerCase();
        const genre = (m.genre || "").toLowerCase();
        const desc = (m.description || "").toLowerCase();
        const year = m.year ? String(m.year) : "";
        return title.includes(s) || genre.includes(s) || desc.includes(s) || year.includes(s);
      })
      .slice(0, 8);
    setResults(r);
    setListOpen(r.length > 0);
  }, [deb, movies]);

  const navigate = useNavigate();

  const pushRecent = (q) => {
    if (!q || !q.trim()) return;
    setRecent((prev) => {
      const next = [q, ...prev.filter((x) => x !== q)].slice(0, 8);
      localStorage.setItem("recentSearches", JSON.stringify(next));
      return next;
    });
  };

  // choose a movie from suggestions: navigate to its detail page
  const choose = (movie) => {
    if (!movie) return;
    pushRecent(movie.title);
    setListOpen(false);
    // navigate to movie detail route (movies/:id)
    navigate(`/movies/${movie.id}`);
  };

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);  // Filter by search term
      pushRecent(query);
    } else {
      onSearch("");  // Show all movies if empty
    }
    setListOpen(false);
  };

  const handleKey = (e) => {
    if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, results.length - 1));
    if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
    if (e.key === "Enter") {
      if (active >= 0) choose(results[active]);
      else handleSearch();
    }
  };

  useEffect(() => {
    const h = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setListOpen(false);
        setActive(-1);
      }
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Voice search not supported");
      return;
    }
    const r = new SR();
    r.lang = "en-US";
    r.interimResults = false;
    r.onstart = () => setListening(true);
    r.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQuery(text);
      onSearch(text);
      pushRecent(text);
    };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    r.start();
  };

  return (
    <div className="relative" ref={ref}>
      <div className="flex items-center gap-2">
        <input
          value={query}
          onChange={(e) => {
            const newQuery = e.target.value;
            setQuery(newQuery);
            setActive(-1);
            // Real-time filtering as user types/deletes
            if (!newQuery.trim()) {
              onSearch("");  // Show all movies when input is empty
            } else {
              onSearch(newQuery);  // Filter as they type
            }
          }}
          onKeyDown={handleKey}
          className="search-input w-44 sm:w-64 lg:w-full"
          placeholder="Search movies, genre or year..."
        />
        <button onClick={handleSearch} className="px-3 py-2 rounded text-2xl text-white hidden sm:inline-block"><IoSearchSharp /></button>
        <button onClick={startVoice} className={`px-3 py-2 rounded ${listening ? "bg-red-500 text-white" : " text-text"}  sm:inline-block`}><i className="fa-solid fa-microphone"></i></button>
      </div>


      {query.trim() !== "" && listOpen && results.length > 0 && (
        <ul className="suggestion-box fixed left-0 right-0 mx-auto w-full sm:w-96 z-40">
          {results.map((m, idx) => (
            <li key={m.id} onClick={() => choose(m)} className={`suggestion-item flex items-center gap-3 ${active === idx ? "bg-card" : ""}`}>
              <img
                src={m.image}
                alt={m.title}
                loading="lazy"
                className=" w-8 sm:w-12 h-16 object-cover rounded"
              />
              <div>
                <div className="font-medium">{m.title}</div>
                <div className="text-xs text-gray-400">{m.genre} • {m.year || ""}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default React.memo(MovieSearch);
