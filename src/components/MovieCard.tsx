import { Link } from "react-router-dom";
import type { MovieSummary } from "@/services/omdb";

const MovieCard = ({ movie }: { movie: MovieSummary }) => {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="group flex-shrink-0 w-[140px] md:w-[180px] transition-transform duration-300 hover:scale-110 hover:z-10"
    >
      <div className="rounded-md overflow-hidden bg-secondary aspect-[2/3]">
        {hasPoster ? (
          <img src={movie.Poster} alt={movie.Title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs text-center p-2">
            {movie.Title}
          </div>
        )}
      </div>
      <p className="mt-1.5 text-xs text-foreground/80 truncate group-hover:text-foreground transition-colors">{movie.Title}</p>
      <p className="text-xs text-muted-foreground">{movie.Year}</p>
    </Link>
  );
};

export default MovieCard;
