import { useState, useEffect } from "react";
import {
  Play,
  Heart,
  Bookmark,
  Share2,
  Star,
  Calendar,
  Globe,
  TrendingUp,
  Film,
  Users,
  X,
  Check,
  ChevronRight,
  Sparkles,
  Info,
  Award,
  Clock,
  ArrowLeft,
} from "lucide-react";

// ============================================================================
// 1. DỮ LIỆU TỪ API RESPONSE & DỮ LIỆU MỞ RỘNG (DIỄN VIÊN, PHIM GỢI Ý)
// ============================================================================

const GENRE_MAP = {
  35: "Hài hước",
  10749: "Lãng mạn",
  18: "Chính kịch",
  10751: "Gia đình",
  12: "Phiêu lưu",
};

const LANGUAGE_MAP = {
  tr: "Tiếng Thổ Nhĩ Kỳ (TR)",
  en: "Tiếng Anh (EN)",
  ko: "Tiếng Hàn (KO)",
  fr: "Tiếng Pháp (FR)",
};

// Dữ liệu gốc từ JSON của người dùng
const INITIAL_MOVIE_RESPONSE = {
  "0": {
    adult: false,
    backdrop_path: "/5WKLqciaXe14emAGZR8WESRQIr7.jpg",
    genre_ids: [35],
    id: 1301248,
    title: "Between 2 Families",
    original_language: "tr",
    original_title: "2 Aile Arasında",
    overview:
      "Two families who first crossed paths amid the chaos of a wedding years ago find themselves caught up in chaos once again.",
    popularity: 386.8582,
    poster_path: "/IBJ6cot7bAAsq1TTnJmKMDffBT.jpg",
    release_date: "2026-12-03",
    softcore: false,
    video: false,
    vote_average: 7.9,
    vote_count: 8,
  },
};

// Danh sách diễn viên phù hợp với bộ phim hài gia đình Thổ Nhĩ Kỳ "2 Aile Arasında"
const MOVIE_CAST_DATA = {
  1301248: [
    {
      id: 101,
      name: "Cengiz Bozkurt",
      character: "Hüseyin Yılmaz",
      role: "Trưởng tộc nhà Yılmaz",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    },
    {
      id: 102,
      name: "Demet Evgar",
      character: "Leyla Kaya",
      role: "Mẹ cô dâu cá tính",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80",
    },
    {
      id: 103,
      name: "Erkan Kolçak Köstendil",
      character: "Mert Yılmaz",
      role: "Chú rể bất đắc dĩ",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    },
    {
      id: 104,
      name: "Hazal Kaya",
      character: "Zeynep Kaya",
      role: "Cô dâu nổi loạn",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    },
    {
      id: 105,
      name: "Şinasi Yurtsever",
      character: "Emre Amca",
      role: "Ông chú rắc rối",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
    },
    {
      id: 106,
      name: "Devrim Yakut",
      character: "Melahat Teyze",
      role: "Bà cô hàng xóm",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=80",
    },
  ],
};

// Danh sách phim gợi ý (cùng thể loại Hài hước / Gia đình / Điện ảnh Thổ Nhĩ Kỳ)
const RECOMMENDED_MOVIES = [
  {
    id: 2001,
    title: "Aile Arasında",
    original_title: "Aile Arasında",
    original_language: "tr",
    genre_ids: [35, 10751],
    release_date: "2017-12-01",
    vote_average: 8.2,
    vote_count: 412,
    popularity: 214.5,
    poster_path:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop&q=80",
    backdrop_path:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Fikret, người vừa chia tay vợ sau 21 năm chung sống, tình cờ gặp gỡ nữ ca sĩ Solmaz và bị cuốn vào một đám cưới truyền thống đầy dở khóc dở cười để giữ thể diện trước gia đình thông gia.",
  },
  {
    id: 2002,
    title: "Düğün Dernek",
    original_title: "Düğün Dernek",
    original_language: "tr",
    genre_ids: [35],
    release_date: "2013-12-06",
    vote_average: 7.6,
    vote_count: 328,
    popularity: 189.2,
    poster_path:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&auto=format&fit=crop&q=80",
    backdrop_path:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Bốn người bạn thân ở một thị trấn nhỏ tại Sivas chỉ có vỏn vẹn 10 ngày để tổ chức một lễ cưới hoành tráng theo phong tục địa phương nhưng lại không hề có một xu dính túi.",
  },
  {
    id: 2003,
    title: "Eyvah Eyvah",
    original_title: "Eyvah Eyvah",
    original_language: "tr",
    genre_ids: [35, 12],
    release_date: "2010-02-26",
    vote_average: 7.5,
    vote_count: 290,
    popularity: 165.4,
    poster_path:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
    backdrop_path:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Hüseyin, một chàng nhạc công kèn clarinet hiền lành sống cùng ông bà tại một ngôi làng yên bình, buộc phải lên đường đến Istanbul náo nhiệt sau một biến cố gia đình bất ngờ.",
  },
  {
    id: 2004,
    title: "Görümce",
    original_title: "Görümce",
    original_language: "tr",
    genre_ids: [35, 10749],
    release_date: "2016-12-02",
    vote_average: 6.9,
    vote_count: 195,
    popularity: 142.8,
    poster_path:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&auto=format&fit=crop&q=80",
    backdrop_path:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Yeliz luôn bao bọc cậu em trai Ahmet quá mức cho đến ngày cậu tuyên bố đính hôn. Không chấp nhận mất em trai, Yeliz lập hàng loạt kế hoạch hài hước để phá đám cưới.",
  },
  {
    id: 2005,
    title: "Eltilerin Savaşı",
    original_title: "Eltilerin Savaşı",
    original_language: "tr",
    genre_ids: [35, 10751],
    release_date: "2020-01-31",
    vote_average: 7.1,
    vote_count: 245,
    popularity: 201.9,
    poster_path:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&auto=format&fit=crop&q=80",
    backdrop_path:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1400&auto=format&fit=crop&q=80",
    overview:
      "Cuộc chiến ngầm không hồi kết giữa hai chị em dâu Sultan và Gizem từ mạng xã hội đến đời thực khiến hai anh em ruột rơi vào vô số tình huống oái oăm.",
  },
];

// ============================================================================
// 2. HÀM TIỆN ÍCH (HELPER FUNCTIONS)
// ============================================================================

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

const getBackdropUrl = (path) => {
  if (!path)
    return "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&auto=format&fit=crop&q=80";
  return path.startsWith("http") ? path : `${TMDB_IMAGE_BASE}/original${path}`;
};

const getPosterUrl = (path) => {
  if (!path)
    return "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80";
  return path.startsWith("http") ? path : `${TMDB_IMAGE_BASE}/w500${path}`;
};

const formatDateVN = (dateStr) => {
  if (!dateStr) return "Đang cập nhật";
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
};

// ============================================================================
// 3. COMPONENT CHÍNH: MovieDetail App
// ============================================================================

export default function App() {
  const primaryMovie = INITIAL_MOVIE_RESPONSE["0"];

  // State quản lý phim hiện tại (mặc định là "Between 2 Families" từ JSON)
  const [currentMovie, setCurrentMovie] = useState(primaryMovie);
  // State tương tác người dùng
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchlisted, setIsWatchlisted] = useState(false);
  const [userRating, setUserRating] = useState(null);
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [posterError, setPosterError] = useState(false);
  const [backdropError, setBackdropError] = useState(false);

  // Reset lỗi ảnh khi chuyển phim
  useEffect(() => {
    setPosterError(false);
    setBackdropError(false);
  }, [currentMovie.id]);

  // Hiển thị thông báo nhanh (Toast)
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  // Xử lý chia sẻ liên kết
  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    triggerToast(`Đã sao chép liên kết phim "${currentMovie.title}"!`);
  };

  // Xử lý chọn phim từ danh sách gợi ý
  const handleSelectMovie = (movie) => {
    setCurrentMovie(movie);
    window.scrollTo({ top: 0, behavior: "smooth" });
    triggerToast(`Đang xem thông tin phim: ${movie.title}`);
  };

  // Tính toán điểm đánh giá phần trăm cho vòng tròn SVG
  const ratingScore = Number(currentMovie.vote_average || 0).toFixed(1);
  const ratingPercent = Math.min(
    100,
    Math.max(0, (currentMovie.vote_average / 10) * 100),
  );
  const strokeDashoffset = 138.2 - (138.2 * ratingPercent) / 100;

  // Lấy danh sách diễn viên cho phim hiện tại (fallback về danh sách diễn viên chính nếu là phim gợi ý)
  const castList = MOVIE_CAST_DATA[currentMovie.id] || MOVIE_CAST_DATA[1301248];

  // Danh sách gợi ý (loại trừ phim đang xem, bổ sung lại phim gốc nếu người dùng đang xem phim gợi ý)
  const suggestions =
    currentMovie.id === primaryMovie.id
      ? RECOMMENDED_MOVIES
      : [
          primaryMovie,
          ...RECOMMENDED_MOVIES.filter((m) => m.id !== currentMovie.id),
        ];

  return (
    <div className="min-h-screen bg-[#090d16] pb-20 font-sans text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* =====================================================================
          TOAST NOTIFICATION (THÔNG BÁO TƯƠNG TÁC)
      ===================================================================== */}
      {toastMessage && (
        <div className="animate-fade-in fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-xl border border-amber-500/40 bg-slate-900/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/20 text-amber-400">
            <Check className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* =====================================================================
          THANH ĐIỀU HƯỚNG TRÊN CÙNG (TOP NAVBAR)
      ===================================================================== */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#090d16]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 shadow-lg shadow-amber-500/20">
              <Film className="h-5 w-5 text-slate-950" />
            </div>
            <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              CineStream<span className="text-amber-400">.vn</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {currentMovie.id !== primaryMovie.id && (
              <button
                onClick={() => handleSelectMovie(primaryMovie)}
                className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/15 px-3.5 py-1.5 text-xs font-medium text-amber-300 transition-all hover:bg-amber-500/25 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Quay lại Between 2 Families</span>
              </button>
            )}
            <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-400 sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              TMDB ID: #{currentMovie.id}
            </span>
          </div>
        </div>
      </header>

      {/* =====================================================================
          1. HERO BANNER (BACKDROP + POSTER + THÔNG TIN CHÍNH)
      ===================================================================== */}
      <section className="relative w-full overflow-hidden">
        {/* Ảnh nền Backdrop */}
        <div className="absolute inset-0 h-[560px] sm:h-[620px] lg:h-[660px]">
          <img
            src={
              backdropError
                ? "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&auto=format&fit=crop&q=80"
                : getBackdropUrl(currentMovie.backdrop_path)
            }
            alt={currentMovie.title}
            onError={() => setBackdropError(true)}
            className="h-full w-full scale-105 object-cover object-center transition-transform duration-1000"
          />
          {/* Lớp phủ Gradient nhiều tầng tạo chiều sâu điện ảnh */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/75 to-[#090d16]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090d16] via-[#090d16]/65 to-transparent" />
        </div>

        {/* Nội dung chính trên Banner */}
        <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 sm:pt-16 lg:px-8">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-end lg:gap-12">
            {/* Poster Phim */}
            <div className="group w-56 shrink-0 sm:w-64 lg:w-72">
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                <img
                  src={
                    posterError
                      ? "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop&q=80"
                      : getPosterUrl(currentMovie.poster_path)
                  }
                  alt={currentMovie.title}
                  onError={() => setPosterError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Huy hiệu độ tuổi / Phân loại */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="rounded-md border border-emerald-500/30 bg-black/70 px-2.5 py-1 text-xs font-bold tracking-wider text-emerald-400 uppercase backdrop-blur-md">
                    {currentMovie.adult ? "18+" : "PG-13"}
                  </span>
                  <span className="rounded-md bg-amber-500 px-2.5 py-1 text-xs font-bold tracking-wider text-slate-950 uppercase shadow">
                    HD
                  </span>
                </div>
              </div>
            </div>

            {/* Cột thông tin tiêu đề & nút hành động */}
            <div className="flex-1 space-y-5 text-center md:text-left">
              {/* Thể loại & Năm phát hành */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                {currentMovie.genre_ids?.map((gid) => (
                  <span
                    key={gid}
                    className="rounded-full border border-amber-500/30 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300"
                  >
                    {GENRE_MAP[gid] || "Phim điện ảnh"}
                  </span>
                ))}
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
                  {currentMovie.release_date?.slice(0, 4)}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200 uppercase backdrop-blur-md">
                  {currentMovie.original_language}
                </span>
              </div>

              {/* Tên phim & Tên gốc */}
              <div>
                <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {currentMovie.title}
                </h1>
                {currentMovie.original_title && (
                  <p className="mt-2 text-base font-medium text-slate-300 italic sm:text-lg">
                    Tên gốc:{" "}
                    <span className="text-amber-300/90 not-italic">
                      "{currentMovie.original_title}"
                    </span>
                  </p>
                )}
              </div>

              {/* Điểm đánh giá TMDB & Độ phổ biến */}
              <div className="flex flex-wrap items-center justify-center gap-6 pt-1 md:justify-start">
                {/* Vòng tròn điểm số */}
                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-2.5 backdrop-blur-md">
                  <div className="relative flex h-12 w-12 items-center justify-center">
                    <svg className="h-12 w-12 -rotate-90" viewBox="0 0 52 52">
                      <circle
                        cx="26"
                        cy="26"
                        r="22"
                        fill="transparent"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="4"
                      />
                      <circle
                        cx="26"
                        cy="26"
                        r="22"
                        fill="transparent"
                        stroke="#f59e0b"
                        strokeWidth="4"
                        strokeDasharray="138.2"
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-sm font-extrabold text-white">
                      {ratingScore}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1 text-xs font-bold tracking-wider text-amber-400 uppercase">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      <span>Điểm TMDB</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Dựa trên{" "}
                      <strong className="text-slate-200">
                        {currentMovie.vote_count}
                      </strong>{" "}
                      lượt đánh giá
                    </p>
                  </div>
                </div>

                {/* Chỉ số phổ biến */}
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-2.5 backdrop-blur-md">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs text-slate-400">
                      Độ phổ biến
                    </span>
                    <span className="text-sm font-bold text-emerald-400">
                      {Number(currentMovie.popularity).toFixed(2)} điểm
                    </span>
                  </div>
                </div>
              </div>

              {/* Cụm nút tương tác (Action Buttons) */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
                <button
                  onClick={() => setShowTrailerModal(true)}
                  className="flex transform cursor-pointer items-center gap-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3.5 font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:-translate-y-0.5 hover:from-amber-400 hover:to-orange-400 active:translate-y-0"
                >
                  <Play className="h-5 w-5 fill-slate-950" />
                  <span>Phát Trailer</span>
                </button>

                <button
                  onClick={() => {
                    setIsFavorite(!isFavorite);
                    triggerToast(
                      !isFavorite
                        ? `Đã thêm "${currentMovie.title}" vào mục Yêu thích`
                        : `Đã bỏ yêu thích "${currentMovie.title}"`,
                    );
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3.5 font-semibold transition-all ${
                    isFavorite
                      ? "border-rose-500/50 bg-rose-500/20 text-rose-300"
                      : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                  }`}
                  title="Yêu thích"
                >
                  <Heart
                    className={`h-5 w-5 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`}
                  />
                  <span className="hidden sm:inline">
                    {isFavorite ? "Đã thích" : "Yêu thích"}
                  </span>
                </button>

                <button
                  onClick={() => {
                    setIsWatchlisted(!isWatchlisted);
                    triggerToast(
                      !isWatchlisted
                        ? `Đã lưu "${currentMovie.title}" vào danh sách xem sau`
                        : `Đã xóa "${currentMovie.title}" khỏi danh sách xem sau`,
                    );
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3.5 font-semibold transition-all ${
                    isWatchlisted
                      ? "border-sky-500/50 bg-sky-500/20 text-sky-300"
                      : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                  }`}
                  title="Thêm vào danh sách"
                >
                  <Bookmark
                    className={`h-5 w-5 ${isWatchlisted ? "fill-sky-400 text-sky-400" : ""}`}
                  />
                  <span className="hidden sm:inline">
                    {isWatchlisted ? "Đã lưu" : "Xem sau"}
                  </span>
                </button>

                <button
                  onClick={handleShare}
                  className="cursor-pointer rounded-xl border border-white/15 bg-white/5 p-3.5 text-slate-200 transition-all hover:bg-white/10"
                  title="Chia sẻ phim"
                >
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. NỘI DUNG CHI TIẾT & THÔNG SỐ BỘ PHIM (OVERVIEW & METADATA)
      ===================================================================== */}
      <main className="mx-auto mt-6 max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cột trái: Nội dung tóm tắt & Đánh giá nhanh */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-sm sm:p-8">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="h-6 w-1.5 rounded-full bg-amber-500" />
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Nội dung phim
                </h2>
              </div>

              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                {currentMovie.overview}
              </p>

              {/* Bản dịch tóm tắt tiếng Việt cho người dùng dễ theo dõi */}
              {currentMovie.id === 1301248 && (
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-slate-400">
                  <span className="mb-1 block font-semibold text-amber-400">
                    Tóm tắt tiếng Việt:
                  </span>
                  Hai gia đình từng tình cờ chạm trán nhau giữa khung cảnh hỗn
                  loạn của một đám cưới nhiều năm trước nay lại một lần nữa bị
                  cuốn vào vòng xoáy dở khóc dở cười khi số phận đưa đẩy họ tái
                  ngộ.
                </div>
              )}

              {/* Khu vực chấm điểm tương tác của người xem */}
              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Đánh giá của bạn về bộ phim
                  </h3>
                  <p className="text-xs text-slate-400">
                    Nhấn chọn số sao để gửi nhận xét nhanh
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                    <button
                      key={star}
                      onClick={() => {
                        setUserRating(star);
                        triggerToast(
                          `Bạn đã chấm ${star}/10 điểm cho "${currentMovie.title}"!`,
                        );
                      }}
                      className={`h-8 w-8 cursor-pointer rounded-lg text-xs font-bold transition-all ${
                        userRating && star <= userRating
                          ? "scale-105 bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                          : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/15"
                      }`}
                    >
                      {star}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Cột phải: Bảng thông tin kỹ thuật (Metadata) */}
          <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-sm sm:p-7">
            <div>
              <div className="mb-5 flex items-center gap-2.5">
                <Info className="h-5 w-5 text-amber-400" />
                <h2 className="text-lg font-bold text-white">
                  Thông tin chi tiết
                </h2>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-center justify-between border-b border-white/5 py-2">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <Film className="h-4 w-4 text-slate-500" />
                    Tên gốc
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {currentMovie.original_title}
                  </dd>
                </div>

                <div className="flex items-center justify-between border-b border-white/5 py-2">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <Calendar className="h-4 w-4 text-slate-500" />
                    Ngày phát hành
                  </dt>
                  <dd className="font-semibold text-white">
                    {formatDateVN(currentMovie.release_date)}
                  </dd>
                </div>

                <div className="flex items-center justify-between border-b border-white/5 py-2">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <Globe className="h-4 w-4 text-slate-500" />
                    Ngôn ngữ gốc
                  </dt>
                  <dd className="font-semibold text-white">
                    {LANGUAGE_MAP[currentMovie.original_language] ||
                      currentMovie.original_language.toUpperCase()}
                  </dd>
                </div>

                <div className="flex items-center justify-between border-b border-white/5 py-2">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <Award className="h-4 w-4 text-slate-500" />
                    Thể loại
                  </dt>
                  <dd className="font-semibold text-amber-300">
                    {currentMovie.genre_ids
                      ?.map((id) => GENRE_MAP[id] || "Khác")
                      .join(", ")}
                  </dd>
                </div>

                <div className="flex items-center justify-between border-b border-white/5 py-2">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <Clock className="h-4 w-4 text-slate-500" />
                    Trạng thái
                  </dt>
                  <dd className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    Đã phát hành
                  </dd>
                </div>

                <div className="flex items-center justify-between py-2">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <TrendingUp className="h-4 w-4 text-slate-500" />
                    Chỉ số Popularity
                  </dt>
                  <dd className="font-mono font-semibold text-slate-200">
                    {currentMovie.popularity}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. DANH SÁCH DIỄN VIÊN (CAST SECTION)
        ===================================================================== */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-7 w-1.5 rounded-full bg-amber-500" />
              <div>
                <h2 className="flex items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                  <span>Diễn viên hàng đầu</span>
                  <Users className="h-5 w-5 text-amber-400" />
                </h2>
                <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                  Dàn diễn viên thực lực góp mặt trong "{currentMovie.title}"
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
            {castList.map((actor) => (
              <div
                key={actor.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40"
              >
                <div className="relative aspect-[4/4] overflow-hidden bg-slate-800">
                  <img
                    src={actor.avatar}
                    alt={actor.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  <span className="absolute right-2.5 bottom-2 left-2.5 truncate text-[11px] font-medium text-amber-300/90">
                    {actor.role}
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="truncate text-sm font-bold text-white transition-colors group-hover:text-amber-300">
                    {actor.name}
                  </h3>
                  <p className="mt-1 truncate text-xs text-slate-400">
                    Vai:{" "}
                    <span className="text-slate-300">{actor.character}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================================
            4. DANH SÁCH GỢI Ý PHIM (RECOMMENDED MOVIES)
        ===================================================================== */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-7 w-1.5 rounded-full bg-amber-500" />
              <div>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  Phim đề xuất cho bạn
                </h2>
                <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                  Những bộ phim hài hước & gia đình đặc sắc cùng phong cách
                </p>
              </div>
            </div>
            <span className="hidden items-center gap-1 text-xs font-medium text-amber-400 sm:flex">
              Nhấn vào phim để xem chi tiết
              <ChevronRight className="h-4 w-4" />
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {suggestions.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleSelectMovie(movie)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/50"
              >
                {/* Poster phim gợi ý */}
                <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
                  <img
                    src={getPosterUrl(movie.poster_path)}
                    alt={movie.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-90" />

                  {/* Điểm rating góc trên */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-lg border border-white/10 bg-black/75 px-2 py-1 backdrop-blur-md">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-white">
                      {Number(movie.vote_average).toFixed(1)}
                    </span>
                  </div>

                  {/* Nút xem nhanh khi hover */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg">
                      <Play className="h-3.5 w-3.5 fill-slate-950" />
                      Xem chi tiết
                    </span>
                  </div>

                  {/* Năm & Ngôn ngữ dưới cùng poster */}
                  <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between text-[11px] font-medium text-slate-300">
                    <span>{movie.release_date?.slice(0, 4)}</span>
                    <span className="rounded bg-white/15 px-1.5 py-0.5 text-white uppercase">
                      {movie.original_language}
                    </span>
                  </div>
                </div>

                {/* Tên phim */}
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div>
                    <h3 className="line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-amber-400 sm:text-base">
                      {movie.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                      {movie.genre_ids
                        ?.map((id) => GENRE_MAP[id] || "Phim")
                        .join(" • ")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* =====================================================================
          MODAL XEM TRAILER (TRAILER PREVIEW MODAL)
      ===================================================================== */}
      {showTrailerModal && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setShowTrailerModal(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Play className="h-5 w-5 fill-amber-400 text-amber-400" />
                <h3 className="text-base font-bold text-white sm:text-lg">
                  Trailer Chính Thức: {currentMovie.title} (
                  {currentMovie.original_title})
                </h3>
              </div>
              <button
                onClick={() => setShowTrailerModal(false)}
                className="cursor-pointer rounded-lg bg-white/5 p-1.5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Khung Video Trailer */}
            <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden bg-black">
              <img
                src={getBackdropUrl(currentMovie.backdrop_path)}
                alt="Trailer Preview"
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
              <div className="relative z-10 max-w-lg space-y-4 px-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/20 text-amber-400 shadow-lg shadow-amber-500/20">
                  <Play className="ml-1 h-8 w-8 fill-amber-400" />
                </div>
                <h4 className="text-xl font-bold text-white">
                  {currentMovie.title} — Official Teaser Trailer
                </h4>
                <p className="text-sm text-slate-300">
                  Khởi chiếu chính thức vào ngày{" "}
                  <span className="font-semibold text-amber-400">
                    {formatDateVN(currentMovie.release_date)}
                  </span>
                  . Trải nghiệm những tình huống hài hước bùng nổ giữa hai gia
                  đình!
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setShowTrailerModal(false)}
                    className="cursor-pointer rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400"
                  >
                    Đóng trình phát
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
