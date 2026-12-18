"use client";

import { Suspense, use } from "react";
import AgentDetail from "../../components/agents/AgentDetail";

function AgentDetailRoute({ params }) {
  const { slug } = use(params);

  return <AgentDetail slug={slug} />;
}

export default function AgentDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="agent-detail-page">
          <p className="agent-detail__state" role="status">
            Henter medarbejder...
          </p>
        </main>
      }
    >
      <AgentDetailRoute params={params} />
    </Suspense>
  );
}
