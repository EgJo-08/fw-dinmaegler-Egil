import Image from "next/image"
import dinMaeglerImage from "../../../images/din-maegler.jpg"
import mapIcon from "../../../images/map-icon.jpg"
import paperplaceIcon from "../../../images/paperplace-icon.jpg"
import phoneIcon from "../../../images/phone-icon.jpg"
import "./footers.css"
export default function BigFooter() {
    return (
        <section>
            <article className="footer-article">
                <article className="header-footer">
                    <h3>
                        <Image src={dinMaeglerImage} alt="Din Mægler" />
                        <p>din mægler</p>
                    </h3>
                    <p>
                        There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words.
                    </p>
                </article>
                <article className="infobox-footer">
                    <article>
                        <Image src={phoneIcon} alt="Phone icon" />
                        <div>
                        <span><p>Ring til os</p></span>
                        <p>+45 7070 4000</p>
                        </div>
                    </article>
                    <article>
                        <Image src={paperplaceIcon} alt="Email icon" />
                        <div>
                        <span><p>Send en mail</p></span>
                        <p>4000@dinmaegler.com</p>
                        </div>
                    </article>
                    <article>
                        <Image src={mapIcon} alt="google map icon" />
                        <div>
                        <span><p>butik</p></span>
                        <p>Stændertorvet 78, 4000 Roskilde</p>
                        </div>
                    </article>
                    <article>
                        Din Mægler Roskilde, er din boligibutik i lokalområdet.
                    </article>
                </article>
                <article className="links-footer">
                    <h4>Quick links</h4>
                    <ul>
                        <li>Boliger til salg</li>
                        <li>Mæglere</li>
                        <li>Kontakt os</li>
                        <li>Log ind / bliv bruger</li>
                    </ul>
                </article>
                <article className="dms-footer">
                    <p><span className="xtrasmall">medlem af</span> <span className="namebig">dms </span> <span className="small">dansk mægler sammenslutning</span></p>

                </article>
            </article>
        </section>
    )
}