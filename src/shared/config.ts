import type { TTabItem } from "@/shared/types";
// Trending Movie and Trending Top Rate tabs config
export const TRENDING_TABS: TTabItem[] = [
  {
    id: "all",
    label: "All",
    endpoint: "/trending/all/day",
  },
  {
    id: "movie",
    label: "Movie",
    endpoint: "/trending/movie/day",
  },
  {
    id: "tv",
    label: "TV Show",
    endpoint: "/trending/tv/day",
  },
];

export const TOP_RATED_TABS: TTabItem[] = [
  {
    id: "movie",
    label: "Movie",
    endpoint: "/movie/top_rated",
  },
  {
    id: "tv",
    label: "TV Show",
    endpoint: "/tv/top_rated",
  },
];

// API Base URL
export const BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_TOKEN = import.meta.env.VITE_IMDB_ACCESS_TOKEN;
