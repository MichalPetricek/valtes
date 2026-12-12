import React from "react";
import { FiPhone, FiMail, FiMapPin, FiFileText, FiArrowUpRight, FiSend } from "react-icons/fi";
import Seo from "../../Components/Seo";
import { PageHero } from "../../Components/Blocks";
import { company, people, primaryContact } from "../../data/site";

const initials = (name) =>
  name
    .replace("Ing. ", "")
    .split(" ")
    .map((w) => w[0])
    .join("");

const Kontakt = () => (
  <>
    <Seo
      title="Kontakt"
      description="Kontakt na VALTES s.r.o.: provozovna Za Mlýnem 351, 463 11 Liberec. Poptávky: Dominik Lauko, vedoucí výroby, +420 734 331 217, dominik.lauko@valtes.cz."
      path="/kontakt"
    />
    <PageHero
      eyebrow="Kontakt"
      title="Pojďme se domluvit"
      intro="Poptávky, výkresy i dotazy k technologii posílejte vedoucímu výroby. Ozveme se co nejdřív."
    />

    <section className="section section--pull">
      <div className="container">
        <div className="people">
          {people.map((p) => (
            <article key={p.email} className={`person reveal ${p.primary ? "person--primary" : ""}`}>
              <div className="person__head">
                <span className="person__avatar" aria-hidden="true">{initials(p.name)}</span>
                <div>
                  <span className="person__role">{p.role}</span>
                  <h2 className="person__name">{p.name}</h2>
                </div>
              </div>
              <div className="person__links">
                <a href={p.phoneHref}><FiPhone aria-hidden="true" /> {p.phone}</a>
                <a href={`mailto:${p.email}`}><FiMail aria-hidden="true" /> {p.email}</a>
              </div>
            </article>
          ))}
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card reveal">
              <span className="info-card__icon"><FiMapPin aria-hidden="true" /></span>
              <div>
                <h3>Provozovna</h3>
                <p>{company.provozovna.street}<br />{company.provozovna.city}</p>
                <a className="arrow-link" href={company.provozovna.mapsLink} target="_blank" rel="noreferrer">
                  Navigovat <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="info-card reveal">
              <span className="info-card__icon"><FiFileText aria-hidden="true" /></span>
              <div>
                <h3>Fakturační údaje</h3>
                <p>
                  {company.name}<br />
                  {company.fakturace.street}<br />
                  {company.fakturace.city}
                </p>
                <p className="mono">IČO: {company.ico}<br />DIČ: {company.dic}</p>
              </div>
            </div>
            <a className="info-card info-card--link reveal" href={`mailto:${primaryContact.email}?subject=Popt%C3%A1vka`}>
              <span className="info-card__icon"><FiSend aria-hidden="true" /></span>
              <div>
                <h3>Poptávka</h3>
                <p>Výkres nebo popis dílu pošlete na {primaryContact.email}.</p>
              </div>
            </a>
          </div>
          <div className="map reveal">
            <iframe
              title="Mapa: provozovna VALTES, Za Mlýnem 351, Liberec"
              src={company.provozovna.mapsEmbed}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  </>
);

export default Kontakt;
