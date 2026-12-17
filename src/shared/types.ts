// TMDB response type
export type TMediaItem = {
  id: number;
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  original_language: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  softcore: boolean;
  vote_average: number;
  vote_count: number;
  media_type?: "movie" | "tv";
  name?: string;
  title?: string;
  first_air_date?: string;
  release_date?: string;
};

// Tabs Item type
export type TTabItem = {
  id: string;
  label: string;
  endpoint: string;
};
