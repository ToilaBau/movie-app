import type { TMediaItem } from "@/shared/types";
import CircularProgressBar from "./CircularProgressBar";

interface IMovieCardProps {
  movie: TMediaItem;
}

export default function MovieCard({ movie }: IMovieCardProps) {
  const isMovie = movie.title ? true : false;
  return (
    <div className="relative rounded-lg border border-slate-800">
      {!isMovie && (
        <span className="absolute top-2 right-2 rounded-md bg-slate-600 p-2 font-bold">
          TV Show
        </span>
      )}
      <img
        className="rounded-lg"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.name ? movie.name : movie.title}
      />
      <div className="relative -top-5 px-4">
        <CircularProgressBar
          percent={Math.round(movie.vote_average * 10)}
          strokeColor={
            movie.vote_average >= 7
              ? "green"
              : movie.vote_average >= 5
                ? "orange"
                : "red"
          }
        />
        <h1 className="font-bold">{movie.name ? movie.name : movie.title}</h1>
        <p className="text-slate-300">
          {movie.release_date ? movie.release_date : movie.first_air_date}
        </p>
      </div>
    </div>
  );
}
