import Link from "next/link";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <section className="not-found" aria-labelledby="not-found-title">
        <h1 className="not-found__title" id="not-found-title">
          Hov!
        </h1>
        <h2>Du er havnet på en side som ikke findes!</h2>
        <p>
          Det er vi kede af! Vi har sendt en besked af sted til vores
          <br />
          internetbureau, og bedt dem se på fejlen.
        </p>
        <Link className="not-found__home" href="/">
          Tilbage til forsiden
        </Link>
      </section>
    </main>
  );
}
