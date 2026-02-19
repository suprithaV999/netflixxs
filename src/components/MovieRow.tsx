import { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMoviesByCategory } from "@/services/omdb";
import MovieCard from "./MovieCard";

const MovieRow = ({ title, searchTerm }: { title: string; searchTerm: string }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: movies = [], isLoading } = useQuery({
    queryKey: ["movies", searchTerm],
    queryFn: () => getMoviesByCategory(searchTerm),
  });

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -600 : 600, behavior: "smooth" });
    }
  };

  if (isLoading) {
    return (
      <div className="px-4 md:px-12 mb-8">
        <h2 className="text-lg md:text-xl font-semibold mb-3 text-foreground">{title}</h2>
        <div className="flex gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex-shrink-0 w-[140px] md:w-[180px] aspect-[2/3] rounded-md bg-secondary animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!movies.length) return null;

  return (
    <div className="px-4 md:px-12 mb-8 group/row">
      <h2 className="text-lg md:text-xl font-semibold mb-3 text-foreground">{title}</h2>
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-8 z-10 w-10 bg-gradient-to-r from-background/90 to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <div ref={scrollRef} className="flex gap-3 overflow-x-auto hide-scrollbar">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-8 z-10 w-10 bg-gradient-to-l from-background/90 to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronRight className="w-6 h-6 text-foreground" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
