import type { MovieDetail } from "../types/types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: MovieDetail[];
};

const MovieList = ({ movies }: MovieListProps) => {
  return (
    <>
      <h1 className="page-title">The Lord of the Rings</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
};

export default MovieList;