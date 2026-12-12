import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FiArrowRight } from "react-icons/fi";
import { PageHero } from "../Components/Blocks";

const NotFound = () => (
  <>
    <Helmet>
      <title>Stránka nenalezena | VALTES s.r.o.</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <PageHero
      eyebrow="Chyba 404"
      title="Tuhle stránku jsme nenašli"
      intro="Odkaz je možná zastaralý. Pokračujte na úvod nebo nám rovnou napište."
    >
      <div className="hero__actions">
        <Link to="/" className="btn btn--primary btn--lg">
          Na úvod <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/kontakt" className="btn btn--outline btn--lg">Kontakt</Link>
      </div>
    </PageHero>
  </>
);

export default NotFound;
