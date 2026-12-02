import { useEffect, useState } from "react";
import { getMovies } from "../../Api";
import type { MovieDetail } from "../../types/types";
import MovieList from "../MovieList";

const MovieListPage = () => {
  const [movies, setMovies] = useState<MovieDetail[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getMovies();
        setMovies(data.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Errore imprevisto");
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  if (loading) {
    return <p>Caricamento film...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return <MovieList movies={movies} />;
};

export default MovieListPage;