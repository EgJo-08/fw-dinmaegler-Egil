import { Suspense } from "react";
import HomeSearch from "../components/homes/HomeSearch";
import HomeListings from "../components/homes/HomeListings";

async function SearchHero({ searchParams }) {
  const { q } = await searchParams;

  return <HomeSearch searchQuery={typeof q === "string" ? q : ""} />;
}

export default function SalgPage({ searchParams }) {
  return (
    <main>
      <Suspense fallback={<HomeSearch />}>
        <SearchHero searchParams={searchParams} />
      </Suspense>
      <HomeListings showAll />
    </main>
  );
}
