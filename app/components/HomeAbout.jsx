import Image from "next/image";
import familyPhoto from "../../images/familypic.png";
import "./HomeAbout.css";

function InfoIcon({ type }) {
  const paths = {
    sold: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    homes: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    sale: (
      <>
        <path d="M4 13h16M6 13V6h12v7M8 6V4h8v2M7 17h10M9 20h6" />
        <path d="M9 9h6" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    buyer: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6v1" />
      </>
    ),
  };

  return (
    <svg
      className="home-about__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
}

export default function HomeAbout() {
  return (
    <section className="home-about" aria-labelledby="home-about-title">
      <div className="home-about__inner">
        <div className="home-about__intro">
          <div className="home-about__visual">
            <div className="home-about__photo">
              <Image
                src={familyPhoto}
                alt="En familie i deres hjem"
                fill
                sizes="(max-width: 700px) 80vw, 350px"
              />
            </div>
            <div className="home-about__photo-frame" aria-hidden="true" />
            <div className="home-about__experience">
              <strong>38+</strong>
              <span>
                års mægler-
                <br />
                erfaring
              </span>
            </div>
          </div>

          <div className="home-about__copy">
            <h2 className="home-about__title" id="home-about-title">
              Vi har fulgt danskerne hjem
              <br />
              i snart 4 årtier
            </h2>
            <h3 className="home-about__eyebrow">
              Det synes vi siger noget om os!
            </h3>
            <p>
              Et boligskifte handler om mere end mursten. Vi hjælper dig trygt
              gennem hele processen, fra de første tanker til nøglerne er
              overdraget.
            </p>
            <p>
              Med lokalkendskab og personlig rådgivning finder vi sammen vejen
              hjem til det, der passer til dig.
            </p>
            <div className="home-about__stats">
              <div className="home-about__stat">
                <span className="home-about__stat-icon">
                  <InfoIcon type="sold" />
                </span>
                <span>
                  <strong>4.829</strong>
                  <small>boliger solgt</small>
                </span>
              </div>
              <div className="home-about__stat">
                <span className="home-about__stat-icon">
                  <InfoIcon type="homes" />
                </span>
                <span>
                  <strong>158</strong>
                  <small>boliger til salg</small>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="home-about__services">
          <article className="home-about__service">
            <span className="home-about__service-icon">
              <InfoIcon type="sale" />
            </span>
            <div>
              <h3>Bestil et salgstjek</h3>
              <p>
                Med et Din Mægler Salgstjek bliver du opdateret på værdien af
                din bolig.
              </p>
            </div>
          </article>
          <article className="home-about__service">
            <span className="home-about__service-icon">
              <InfoIcon type="location" />
            </span>
            <div>
              <h3>74 butikker</h3>
              <p>
                Hos Din Mægler er din bolig til salg i 74 butikker fordelt
                rundt om i Danmark.
              </p>
            </div>
          </article>
          <article className="home-about__service">
            <span className="home-about__service-icon">
              <InfoIcon type="buyer" />
            </span>
            <div>
              <h3>Tilmeld køberkartotek</h3>
              <p>
                Når du er tilmeldt, kan vi kontakte dig, inden en ny bolig
                bliver annonceret.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
