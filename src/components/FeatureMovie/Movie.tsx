import type { TMediaItem } from "@/shared/types";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Props {
  movie: TMediaItem;
}

export default function Movie({ movie }: Props) {
  return (
    <>
      <img
        src={`https://image.tmdb.org/t/p/w1920_and_h800_multi_faces${movie?.backdrop_path}`}
        className="w-full brightness-50"
      />
      <div className="absolute bottom-[15%] left-4 w-1/2 text-white sm:w-1/3 md:left-8">
        <p className="mb-1 font-bold">{movie?.title}</p>
        <div>
          <p className="mb-1 inline-block border border-gray-400 p-1 text-gray-400">
            PG13
          </p>
          <p className="text-sm">{movie?.release_date}</p>
        </div>
        <div className="hidden sm:block">
          <p className="font-bold">Overview</p>
          <p className="line-clamp-2">{movie?.overview}</p>
        </div>
        <div className="flex gap-4">
          <button className="rounded-md bg-white px-2 py-1 text-sm text-slate-950">
            <FontAwesomeIcon icon={faPlay} />
            Trailer
          </button>
          <button>View Detail</button>
        </div>
      </div>
    </>
  );
}
