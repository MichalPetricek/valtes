import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import Seo from "../../Components/Seo";
import { PageHero, SectionHead, MachineCard, CtaBand } from "../../Components/Blocks";
import { services, machineById } from "../../data/site";

const ServicePage = ({ slug }) => {
  const service = services.find((s) => s.slug === slug);
  const others = services.filter((s) => s.slug !== slug);
  const related = service.machines.map(machineById).filter(Boolean);

  return (
    <>
      <Seo title={service.title} description={service.seo} path={service.path} />
      <PageHero eyebrow="Služby" title={service.title} intro={service.intro} />

      <section className="section">
        <div className="container">
          {service.blocks.map((b, i) => (
            <div key={b.title} className={`feature ${i % 2 ? "feature--reverse" : ""}`}>
              <div className="feature__media reveal">
                <img src={b.image} alt={b.title} loading="lazy" />
              </div>
              <div className="feature__content reveal">
                <span className="feature__num">0{i + 1}</span>
                <h2 className="section-title section-title--sm">{b.title}</h2>
                <ul className="ticks">
                  {b.points.map((p) => (
                    <li key={p}><FiCheck aria-hidden="true" /> {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <SectionHead eyebrow="Technologie" title="Na čem to vyrobíme" />
            <div className={`machines ${related.length >= 3 ? "machines--3" : "machines--2"}`}>
              {related.map((m) => (
                <MachineCard key={m.id} machine={m} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Další služby" title="Co dalšího pro vás uděláme" />
          <div className="mini-services">
            {others.map((s) => (
              <Link key={s.slug} to={s.path} className="mini-service reveal">
                <img src={s.image} alt="" loading="lazy" />
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.short}</small>
                </span>
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default ServicePage;
