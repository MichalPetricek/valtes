import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPhone, FiMail, FiShuffle, FiClock, FiAward, FiPackage, FiTruck, FiCheckCircle } from "react-icons/fi";
import { primaryContact } from "../data/site";

export const PageHero = ({ eyebrow, title, intro, children }) => (
  <section className="page-hero">
    <div className="page-hero__glow" aria-hidden="true" />
    <div className="container page-hero__inner">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1 className="page-hero__title">{title}</h1>
      {intro && <p className="page-hero__intro">{intro}</p>}
      {children}
    </div>
  </section>
);

export const SectionHead = ({ eyebrow, title, text, align = "left", dark = false }) => (
  <div className={`section-head section-head--${align} ${dark ? "section-head--dark" : ""} reveal`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2 className="section-title">{title}</h2>
    {text && <p className="section-text">{text}</p>}
  </div>
);

export const MachineCard = ({ machine, compact = false }) => (
  <article className={`machine reveal ${compact ? "machine--compact" : ""}`}>
    <div className={`machine__media ${machine.imageCover ? "machine__media--cover" : ""}`}>
      <img src={machine.image} alt={machine.name} loading="lazy" />
      {machine.isNew && <span className="badge">Nově v parku</span>}
    </div>
    <div className="machine__body">
      <span className="machine__cat">{machine.category}</span>
      <h3 className="machine__name">{machine.name}</h3>
      {!compact && (
        <dl className="specs">
          {machine.specs.map(([k, v]) => (
            <div className="specs__row" key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {compact && (
        <ul className="specs-mini">
          {machine.specs.slice(0, 3).map(([k, v]) => (
            <li key={k}><span>{k}</span><b>{v}</b></li>
          ))}
        </ul>
      )}
    </div>
  </article>
);

const icons = {
  flex: FiShuffle,
  clock: FiClock,
  expert: FiAward,
  stock: FiPackage,
  truck: FiTruck,
  check: FiCheckCircle,
};

export const BenefitIcon = ({ name }) => {
  const Icon = icons[name] || FiCheckCircle;
  return <Icon aria-hidden="true" />;
};

export const CtaBand = ({ title = "Máte výkres nebo jen nápad?", text }) => (
  <section className="cta">
    <div className="container">
      <div className="cta__box reveal">
        <div className="cta__glow" aria-hidden="true" />
        <div className="cta__content">
          <span className="eyebrow eyebrow--light">Poptávka</span>
          <h2 className="cta__title">{title}</h2>
          <p className="cta__text">
            {text ||
              `Pošlete nám výkres nebo popis dílu. ${primaryContact.name} se vám ozve s termínem a cenou.`}
          </p>
        </div>
        <div className="cta__actions">
          <a href={`mailto:${primaryContact.email}?subject=Popt%C3%A1vka`} className="btn btn--light">
            <FiMail aria-hidden="true" /> {primaryContact.email}
          </a>
          <a href={primaryContact.phoneHref} className="btn btn--ghost">
            <FiPhone aria-hidden="true" /> {primaryContact.phone}
          </a>
        </div>
      </div>
    </div>
  </section>
);

export const ArrowLink = ({ to, children, className = "" }) => (
  <Link to={to} className={`arrow-link ${className}`}>
    {children} <FiArrowRight aria-hidden="true" />
  </Link>
);
