type MoviePosterProps = {
  posterPath: string | null;
  title: string;
};

const POSTER_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MoviePoster = ({ posterPath, title }: MoviePosterProps) => {
  return (
    <div className="detail__poster">
      {posterPath ? (
        <img
          src={`${POSTER_BASE_URL}${posterPath}`}
          alt={`Poster di ${title}`}
        />
      ) : (
        <span>Poster</span>
      )}
    </div>
  );
};

export default MoviePoster;