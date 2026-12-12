import React from "react";
import { Helmet } from "react-helmet-async";
import { SITE_URL } from "../data/site";

const Seo = ({ title, description, path = "/" }) => {
  const fullTitle = title
    ? `${title} | VALTES s.r.o.`
    : "VALTES s.r.o. | Zakázkové CNC obrábění, svařování a zámečnické práce Liberec";
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
    </Helmet>
  );
};

export default Seo;
