import Nyhedsbrev from "./components/nyhedsbrev/Nyhedsbrev";
import HomeAgents from "./components/agents/HomeAgents";
import HomeListings from "./components/homes/HomeListings";

export default function Home() {
  return (
    <main>
      <HomeListings />
      <HomeAgents />
      <Nyhedsbrev />
    </main>
  );
}
