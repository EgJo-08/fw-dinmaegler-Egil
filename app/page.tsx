import Nyhedsbrev from "./components/nyhedsbrev/Nyhedsbrev";
import HomeAgents from "./components/agents/HomeAgents";
import HomeListings from "./components/homes/HomeListings";
import HomeSearch from "./components/homes/HomeSearch";
import HomeAbout from "./components/HomeAbout";
import AppPromotion from "./components/AppPromotion";

export default function Home() {
  return (
    <main>
      <HomeSearch />
      <HomeAbout />
      <HomeListings />
      <HomeAgents />
      <Nyhedsbrev />
      <AppPromotion />
    </main>
  );
}
