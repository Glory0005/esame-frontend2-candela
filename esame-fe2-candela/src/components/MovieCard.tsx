import { Link } from "react-router";
import type { MovieDetail } from "../types/types";

type MovieCardProps = {
  movie: MovieDetail;
};

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <article className="card">
      <div className="card__poster">
        {movie.poster_path ? (
          <img
            src={`${POSTER_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
          />
        ) : (
          <span>Poster</span>
        )}
      </div>

      <div className="card__body">
        <h2 className="card__title">{movie.title}</h2>
        <p className="card__meta">
          Uscita: {movie.release_date || "N/D"} · Voto: {movie.vote_average}
        </p>
        <p className="card__overview">{movie.overview}</p>
        <Link className="card__cta" to={`/movies/${movie.id}`}>
          Dettaglio
        </Link>
      </div>
    </article>
  );
};

export default MovieCard;