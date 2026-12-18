"use client";

import { Suspense, use } from "react";
import HomeDetail from "../../components/homes/HomeDetail";

function HomeDetailRoute({ params }) {
  const { slug } = use(params);

  return <HomeDetail slug={slug} />;
}

export default function HomeDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="home-detail-page">
          <p className="home-detail__state" role="status">
            Henter bolig...
          </p>
        </main>
      }
    >
      <HomeDetailRoute params={params} />
    </Suspense>
  );
}
