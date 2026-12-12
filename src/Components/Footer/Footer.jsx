import React from "react";
import { Link } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import logo from "../../Images/valtes-logo.webp";
import { company, people, services } from "../../data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo} alt="VALTES" width="110" height="64" loading="lazy" />
          <p>
            Zakázkové obrábění, svařování a zámečnické práce na míru. Kusová i malosériová výroba v Liberci.
          </p>
          <a className="social" href={company.linkedin} target="_blank" rel="noreferrer" aria-label="VALTES na LinkedInu">
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </div>

        <div>
          <h3 className="footer__title">Služby</h3>
          <ul className="footer__list">
            {services.map((s) => (
              <li key={s.slug}><Link to={s.path}>{s.title}</Link></li>
            ))}
            <li><Link to="/technologie">Technologie</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Kontakt</h3>
          <ul className="footer__list footer__list--contact">
            {people.map((p) => (
              <li key={p.email}>
                <strong>{p.name}</strong>
                <span className="muted">{p.role}</span>
                <a href={p.phoneHref}><FiPhone aria-hidden="true" /> {p.phone}</a>
                <a href={`mailto:${p.email}`}><FiMail aria-hidden="true" /> {p.email}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Provozovna</h3>
          <a className="footer__address" href={company.provozovna.mapsLink} target="_blank" rel="noreferrer">
            <FiMapPin aria-hidden="true" />
            <span>{company.provozovna.street}<br />{company.provozovna.city}</span>
          </a>
          <p className="footer__legal">
            {company.name}<br />
            {company.fakturace.street}, {company.fakturace.city}<br />
            IČO: {company.ico} · DIČ: {company.dic}
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {year} {company.name}</span>
        <span>Zakázkové obrábění na míru · Liberec</span>
      </div>
    </footer>
  );
}
