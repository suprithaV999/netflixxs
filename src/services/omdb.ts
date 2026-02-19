const API_KEY = "8ccbbcfb";
const BASE_URL = "https://www.omdbapi.com";

export interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

export interface MovieDetail {
  Response?: string;
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  imdbRating: string;
  imdbVotes: string;
  Type: string;
  Ratings: { Source: string; Value: string }[];
}

export async function searchMovies(query: string): Promise<MovieSummary[]> {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`);
  const data = await res.json();
  return data.Search || [];
}

export async function getMovieById(id: string): Promise<MovieDetail> {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${id}&plot=full`);
  return res.json();
}

export async function getMoviesByCategory(term: string): Promise<MovieSummary[]> {
  return searchMovies(term);
}
