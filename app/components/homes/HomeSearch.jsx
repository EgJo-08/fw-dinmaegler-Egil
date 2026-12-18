import { getHomeImageUrl } from "../../lib/homes";
import "./HomeSearch.css";

export default function HomeSearch({ searchQuery = "" }) {
  const backgroundImageUrl = getHomeImageUrl(
    "/svogerslevhovedgade_189.jpg",
  );

  return (
    <section className="home-search" aria-labelledby="home-search-title">
      <div
        className="home-search__background"
        style={{
          backgroundImage: backgroundImageUrl
            ? `linear-gradient(rgb(29 43 67 / 76%), rgb(29 43 67 / 76%)), url("${backgroundImageUrl}")`
            : undefined,
        }}
        aria-hidden="true"
      />
      <div className="home-search__content">
        <h1 className="home-search__title" id="home-search-title">
          Søg efter din drømmebolig
        </h1>
        <p className="home-search__subtitle">
          Find en bolig, der passer til dig, blandt vores aktuelle boliger til
          salg.
        </p>
        <form className="home-search__form" action="/salg" method="get">
          <label className="home-search__label" htmlFor="home-search-query">
            Hvad skal din næste bolig indeholde?
          </label>
          <div className="home-search__input-row">
            <input
              className="home-search__input"
              id="home-search-query"
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="Søg på fx. glaskeramisk komfur, bryggers, kælder eller lignende"
              autoComplete="off"
              required
            />
            <button className="home-search__submit" type="submit">
              Søg
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
