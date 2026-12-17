import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import type { TTabItem, TMediaItem } from "@/shared/types";
import { BASE_URL, TMDB_TOKEN } from "@/shared/config";

interface MediaListProps {
  title: string;
  tabs: TTabItem[];
}

export default function MediaList({ title, tabs }: MediaListProps) {
  const [mediaList, setMediaList] = useState<TMediaItem[]>([]);
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0].id || "");
  const activeTab =
    tabs.find((tab: TTabItem) => tab.id === activeTabId) || tabs[0];

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const res = await fetch(`${BASE_URL}${activeTab.endpoint}`, {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${TMDB_TOKEN}`,
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP Error ${res.status}`);
        }

        const data = await res.json();
        const trendingMediaList = data.results.slice(0, 12);

        setMediaList(trendingMediaList);
      } catch (err) {
        console.error("Fetch trending failed", err);
      }
    };

    fetchMedia();
  }, [activeTab]);
  return (
    <div className="bg-slate-950 px-4 py-8 text-white md:px-8">
      <div className="mb-4 flex items-center gap-4">
        <h1 className="font-bold">{title}</h1>
        <div className="flex rounded-full border border-neutral-700 p-1">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-red-500 text-slate-50"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {mediaList.map((item: TMediaItem) => (
          <MovieCard key={item.id} movie={item} />
        ))}
      </div>
    </div>
  );
}
