import { Link } from "react-router";
import type { MovieDetail as MovieDetailType } from "../types/types";
import MoviePoster from "./MoviePoster";
import MovieDescription from "./MovieDescription";

type MovieDetailProps = {
  movie: MovieDetailType;
};

const MovieDetail = ({ movie }: MovieDetailProps) => {
  return (
    <>
      <Link className="back-link" to="/">
        ← Torna all’elenco
      </Link>

      <article className="detail">
        <MoviePoster posterPath={movie.poster_path} title={movie.title} />
        <MovieDescription movie={movie} />
      </article>
    </>
  );
};

export default MovieDetail;