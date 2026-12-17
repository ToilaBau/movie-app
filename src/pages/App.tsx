import FeatureMovie from "@/components/FeatureMovie";
import Header from "@/components/Header";
import MediaList from "@/components/MediaList";
import { TOP_RATED_TABS, TRENDING_TABS } from "@/shared/config";

export default function App() {
  return (
    <>
      <Header />
      <FeatureMovie />
      <MediaList title={"Trending"} tabs={TRENDING_TABS} />
      <MediaList title={"Top Rate"} tabs={TOP_RATED_TABS} />
    </>
  );
}
