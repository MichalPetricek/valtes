import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import heroImg from "../../Images/hero-soustruzeni.webp";
import materialImg from "../../Images/material.webp";
import Seo from "../../Components/Seo";
import { SectionHead, MachineCard, BenefitIcon, CtaBand, ArrowLink } from "../../Components/Blocks";
import { services, machineById, benefits } from "../../data/site";

const stats = [
  { value: "20+", label: "let praxe ve strojírenství" },
  { value: "3", label: "nové CNC stroje Hurco" },
  { value: "24/7", label: "výroba, když je potřeba" },
  { value: "2 × 2 m", label: "max. rozměr svařenců" },
];

const steps = [
  { n: "01", title: "Poptávka", text: "Pošlete výkres, model nebo jen popis dílu. Bez dokumentace? Připravíme ji." },
  { n: "02", title: "Nacenění", text: "Navrhneme technologii, materiál a termín, ozveme se s cenou." },
  { n: "03", title: "Výroba a kontrola", text: "Díly vyrobíme na CNC i konvenčních strojích a zkontrolujeme kvalitu." },
  { n: "04", title: "Předání", text: "Hotové díly vám dovezeme sami, nebo zajistíme externí dopravu." },
];

const Uvod = () => {
  const featured = ["hurco-tm6i", "hurco-vmx1", "hurco-vm1"].map(machineById);

  return (
    <>
      <Seo
        description="VALTES s.r.o. – zakázkové CNC obrábění, soustružení, frézování, svařování a zámečnické práce v Liberci. Kusová a malosériová výroba podle vašeho výkresu."
        path="/"
      />

      {/* HERO */}
      <section className="hero">
        <img className="hero__bg" src={heroImg} alt="" fetchpriority="high" />
        <div className="hero__overlay" aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />
        <div className="container hero__inner">
          <span className="eyebrow eyebrow--light hero__eyebrow">
            <span className="pulse" aria-hidden="true" /> CNC obrábění · Svařování · Zámečnické práce · Liberec
          </span>
          <h1 className="hero__title">
            Zakázkové obrábění <span className="text-gradient">na míru.</span>
          </h1>
          <p className="hero__lead">
            Soustružené a frézované díly z oceli, nerezu, litiny i plastu. Od prototypu po malou sérii,
            nově na CNC strojích Hurco.
          </p>
          <div className="hero__actions">
            <Link to="/kontakt" className="btn btn--primary btn--lg">
              Poptat zakázku <FiArrowRight aria-hidden="true" />
            </Link>
            <Link to="/technologie" className="btn btn--ghost btn--lg">
              Strojní vybavení
            </Link>
          </div>
        </div>
        <div className="container">
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label} className="stats__item">
                <span className="stats__value">{s.value}</span>
                <span className="stats__label">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SLUŽBY */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Co děláme"
            title="Tři pilíře naší výroby"
            text="Především obrábíme. Obrábění doplňujeme svařováním, zámečnickými pracemi a přípravou technické dokumentace."
          />
          <div className="services">
            {services.map((s, i) => (
              <Link key={s.slug} to={s.path} className={`service-card reveal ${i === 0 ? "service-card--lg" : ""}`}>
                <div className="service-card__media">
                  <img src={s.image} alt="" loading="lazy" />
                </div>
                <div className="service-card__body">
                  <span className="service-card__num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <span className="service-card__arrow" aria-hidden="true"><FiArrowUpRight /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* O NÁS */}
      <section className="section section--tint">
        <div className="container split">
          <div className="split__media reveal">
            <img src={materialImg} alt="Hutní materiál připravený k obrábění" loading="lazy" />
            <div className="split__chip">
              <strong>Vlastní sklad</strong>
              <span>materiálu</span>
            </div>
          </div>
          <div className="split__content reveal">
            <span className="eyebrow">VALTES s.r.o.</span>
            <h2 className="section-title">Díly podle vašich potřeb, kompletně pod jednou střechou</h2>
            <p className="section-text">
              Specializujeme se na výrobu soustružených a frézovaných dílů podle vašich potřeb, a proto vám
              zajistíme celkový servis.
            </p>
            <p className="section-text">
              Zaměřujeme se na zakázkovou a malosériovou výrobu soustružených i frézovaných dílů z celé řady
              železných, nerezových i dalších materiálů, například plastu a dřeva.
            </p>
            <ul className="checklist">
              <li>Strojní vybavení udržujeme vždy v perfektním stavu.</li>
              <li>Obsluha má desítky let zkušeností a je odborně zaškolená.</li>
              <li>Kvalitu výrobků kontrolujeme, aby splnily stanovené parametry.</li>
            </ul>
            <ArrowLink to="/obrabeni">Více o obrábění</ArrowLink>
          </div>
        </div>
      </section>

      {/* STROJE */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-row">
            <SectionHead
              dark
              eyebrow="Nový strojní park"
              title="Obrábíme na CNC strojích Hurco"
              text="Rozšířili jsme výrobu o CNC soustruh a dvě vertikální obráběcí centra. Díly vyrobíme rychleji a s opakovatelnou přesností."
            />
            <ArrowLink to="/technologie" className="arrow-link--light">Všechny technologie</ArrowLink>
          </div>
          <div className="machines machines--3">
            {featured.map((m) => (
              <MachineCard key={m.id} machine={m} compact />
            ))}
          </div>
        </div>
      </section>

      {/* PROČ MY */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Proč VALTES"
            title="Výhody spolupráce s námi"
            text="Zákazníkům se věnujeme po celou dobu spolupráce a ke každé zakázce přistupujeme individuálně."
            align="center"
          />
          <div className="benefits">
            {benefits.map((b) => (
              <div key={b.title} className="benefit reveal">
                <span className="benefit__icon"><BenefitIcon name={b.icon} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCES */}
      <section className="section section--tint">
        <div className="container">
          <SectionHead eyebrow="Jak spolupracujeme" title="Od výkresu k hotovému dílu" />
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} className="step reveal">
                <span className="step__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Uvod;
