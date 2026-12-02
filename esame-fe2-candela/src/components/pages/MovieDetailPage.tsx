import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getMovieById } from "../../Api";
import type { MovieDetail as MovieDetailType } from "../../types/types";
import MovieDetail from "../MovieDetail";

const MovieDetailPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState<MovieDetailType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        setError(null);

        const data: MovieDetailType = await getMovieById(id);
        setMovie(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Errore imprevisto");
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return <p>Caricamento dettaglio...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!movie) {
    return <p>Film non trovato.</p>;
  }

  return <MovieDetail movie={movie} />;
};

export default MovieDetailPage;