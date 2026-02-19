import { useQuery } from "@tanstack/react-query";
import { getMovieById } from "@/services/omdb";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";

const FEATURED_ID = "tt0111161"; // The Shawshank Redemption

const HeroBanner = () => {
  const { data: movie } = useQuery({
    queryKey: ["featured", FEATURED_ID],
    queryFn: () => getMovieById(FEATURED_ID),
  });

  if (!movie) {
    return <div className="h-[60vh] md:h-[80vh] bg-secondary animate-pulse" />;
  }

  return (
    <header className="relative h-[60vh] md:h-[80vh] flex items-end">
      {movie.Poster && movie.Poster !== "N/A" && (
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      <div className="relative z-10 px-4 md:px-12 pb-16 md:pb-24 max-w-2xl">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">{movie.Title}</h1>
        <p className="text-sm md:text-base text-foreground/80 line-clamp-3 mb-5">{movie.Plot}</p>
        <div className="flex gap-3">
          <Link
            to={`/movie/${movie.imdbID}`}
            className="inline-flex items-center gap-2 bg-muted/80 hover:bg-muted text-foreground px-5 py-2.5 rounded-md font-medium text-sm transition-colors"
          >
            <Info className="w-5 h-5" /> More Info
          </Link>
        </div>
      </div>
    </header>
  );
};

export default HeroBanner;
