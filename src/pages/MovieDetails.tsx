import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMovieById } from "@/services/omdb";
import Navbar from "@/components/Navbar";
import { ArrowLeft, Star } from "lucide-react";

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { data: movie, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 px-4 md:px-12">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-80 aspect-[2/3] bg-secondary animate-pulse rounded-lg" />
            <div className="flex-1 space-y-4">
              <div className="h-8 w-2/3 bg-secondary animate-pulse rounded" />
              <div className="h-4 w-1/3 bg-secondary animate-pulse rounded" />
              <div className="h-24 w-full bg-secondary animate-pulse rounded" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!movie || movie.Response === "False") {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 px-4 md:px-12 text-center">
          <p className="text-muted-foreground text-lg">Movie not found.</p>
          <Link to="/" className="text-primary hover:underline mt-4 inline-block">Go Home</Link>
        </div>
      </main>
    );
  }

  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 px-4 md:px-12 pb-12">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-80 flex-shrink-0">
            {hasPoster ? (
              <img src={movie.Poster} alt={movie.Title} className="w-full rounded-lg shadow-2xl" />
            ) : (
              <div className="w-full aspect-[2/3] bg-secondary rounded-lg flex items-center justify-center text-muted-foreground">
                No Poster
              </div>
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-2">{movie.Title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
              <span>{movie.Year}</span>
              <span>•</span>
              <span>{movie.Runtime}</span>
              <span>•</span>
              <span>{movie.Rated}</span>
            </div>
            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <div className="flex items-center gap-2 mb-5">
                <Star className="w-5 h-5 text-primary fill-primary" />
                <span className="text-foreground font-semibold text-lg">{movie.imdbRating}</span>
                <span className="text-muted-foreground text-sm">/ 10</span>
              </div>
            )}
            <div className="flex flex-wrap gap-2 mb-5">
              {movie.Genre?.split(", ").map((g) => (
                <span key={g} className="px-3 py-1 text-xs rounded-full bg-secondary text-foreground/80">{g}</span>
              ))}
            </div>
            <p className="text-foreground/90 leading-relaxed mb-6">{movie.Plot}</p>
            <div className="space-y-2 text-sm">
              {movie.Director && movie.Director !== "N/A" && (
                <p><span className="text-muted-foreground">Director:</span> <span className="text-foreground">{movie.Director}</span></p>
              )}
              {movie.Actors && movie.Actors !== "N/A" && (
                <p><span className="text-muted-foreground">Cast:</span> <span className="text-foreground">{movie.Actors}</span></p>
              )}
              {movie.Language && movie.Language !== "N/A" && (
                <p><span className="text-muted-foreground">Language:</span> <span className="text-foreground">{movie.Language}</span></p>
              )}
              {movie.Awards && movie.Awards !== "N/A" && (
                <p><span className="text-muted-foreground">Awards:</span> <span className="text-foreground">{movie.Awards}</span></p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MovieDetails;
