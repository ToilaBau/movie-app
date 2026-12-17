import { useEffect, useState } from "react";
import PaginateIndicator from "./PaginateIndicator";
import Movie from "./Movie";
import type { TMediaItem } from "@/shared/types";

export default function FeatureMovie() {
  const [movies, setMovies] = useState([]);
  const [activedMovie, setActivedMovie] = useState<number>();

  useEffect(() => {
    const token = import.meta.env;

    fetch("https://api.themoviedb.org/3/movie/popular", {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${token.VITE_IMDB_ACCESS_TOKEN}`,
      },
    }).then(async (res) => {
      const data = await res.json();
      const popularMovies = data.results.slice(0, 4);
      setMovies(popularMovies);
      setActivedMovie(popularMovies[0].id);
    });
  }, []);
  return (
    <section className="relative">
      {movies
        .filter((movie: TMediaItem) => movie.id === activedMovie)
        .map((movie: TMediaItem) => (
          <Movie key={movie.id} movie={movie} />
        ))}
      <PaginateIndicator
        movies={movies}
        activedMovie={activedMovie}
        setActivedMovie={setActivedMovie}
      />
    </section>
  );
}
