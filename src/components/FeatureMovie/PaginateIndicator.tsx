import type { TMediaItem } from "@/shared/types";

interface Props {
  movies: TMediaItem[];
  activedMovie: number | undefined;
  setActivedMovie: React.Dispatch<React.SetStateAction<number | undefined>>;
}

export default function PaginateIndicator({
  movies,
  activedMovie,
  setActivedMovie,
}: Props) {
  return (
    <div className="absolute right-4 bottom-[10%]">
      <ul className="flex gap-1">
        {movies.map((movie: TMediaItem) => (
          <li
            onClick={() => setActivedMovie(movie.id)}
            key={movie?.id}
            className={`h-2 w-8 cursor-pointer ${movie.id === activedMovie ? "bg-slate-100" : "bg-slate-600 opacity-50"}`}
          ></li>
        ))}
      </ul>
    </div>
  );
}
