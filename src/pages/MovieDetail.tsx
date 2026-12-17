import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function MovieDetail() {
  return (
    <>
      <section className="relative">
        <div className="absolute inset-0">
          <img
            src="https://image.tmdb.org/t/p/original/5WKLqciaXe14emAGZR8WESRQIr7.jpg"
            alt="Banner"
            className="h-full w-full scale-105 object-cover object-center brightness-20 transition-transform duration-1000"
          />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 p-4 text-slate-50 md:flex-row md:items-end">
          <div className="relative w-56 flex-1 overflow-hidden rounded-2xl border border-white/15 lg:w-full">
            <img
              src="https://image.tmdb.org/t/p/original/IBJ6cot7bAAsq1TTnJmKMDffBT.jpg"
              alt="Poster"
              className="h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex-2">
            <h1 className="text-lg leading-tight font-extrabold tracking-tight text-white sm:text-3xl lg:text-5xl">
              Between 2 Families
            </h1>
            <div className="flex items-center gap-4">
              <div className="border p-2">PG-13</div>
              <p>2026/12/12</p>
              <p>The loai</p>
            </div>
            <div className="flex">
              <div className="flex">
                <span>78</span>
                <p>Rating</p>
              </div>
              <div className="flex">
                <FontAwesomeIcon icon={faPlay} />
                <p>Trailer</p>
              </div>
            </div>
            <div>
              <h2 className="font-bold">Overview</h2>
              <p>
                Two families who first crossed paths amid the chaos of a wedding
                years ago find themselves caught up in chaos once again.
              </p>
            </div>
            <div className="grid grid-cols-2">
              <div>
                <h3>Director</h3>
                <p>asdasdasd</p>
              </div>
              <div>
                <h3>Writer</h3>
                <p>asdasdasd</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
