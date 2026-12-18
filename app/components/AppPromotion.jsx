import Image from "next/image";
import phoneOne from "../../images/phone1.png";
import phoneTwo from "../../images/phone2.png";
import "./AppPromotion.css";

function StoreLink({ href, label }) {
  return (
    <a
      className="app-promotion__store-link"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <span className="app-promotion__store-icon" aria-hidden="true">
        {label === "Google Play" ? "▶" : "◇"}
      </span>
      <span>
        <small>Hent den på</small>
        <strong>{label}</strong>
      </span>
    </a>
  );
}

export default function AppPromotion() {
  return (
    <section
      className="app-promotion"
      aria-labelledby="app-promotion-title"
    >
      <div className="app-promotion__inner">
        <div className="app-promotion__content">
          <h2 id="app-promotion-title">
            Hold dig opdateret
            <br />
            på salgsprocessen
          </h2>
          <p>
            Når du sælger din bolig hos Din Mægler, kommunikerer du nemt med
            din ansvarlige mægler eller butik. Følg med i interessen for din
            bolig og få overblik over salgsprocessen.
          </p>
          <div className="app-promotion__stores">
            <StoreLink
              href="https://play.google.com/store/search?q=din%20m%C3%A6gler&c=apps"
              label="Google Play"
            />
            <StoreLink
              href="https://apps.apple.com/dk/search?term=din%20m%C3%A6gler"
              label="App Store"
            />
          </div>
        </div>
        <div className="app-promotion__visual" aria-hidden="true">
          <Image
            className="app-promotion__phone app-promotion__phone--back"
            src={phoneOne}
            alt=""
            sizes="(max-width: 720px) 145px, 190px"
          />
          <Image
            className="app-promotion__phone app-promotion__phone--front"
            src={phoneTwo}
            alt=""
            sizes="(max-width: 720px) 145px, 190px"
          />
        </div>
      </div>
    </section>
  );
}
