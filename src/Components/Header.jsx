import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin, FiChevronDown, FiMenu, FiX, FiArrowRight } from "react-icons/fi";
import logo from "../Images/valtes-logo.webp";
import { company, primaryContact, services } from "../data/site";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
  }, [menuOpen]);

  const servicesActive = services.some((s) => location.pathname.startsWith(s.path));

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <a href={company.provozovna.mapsLink} target="_blank" rel="noreferrer" className="topbar__item">
            <FiMapPin aria-hidden="true" /> {company.provozovna.full}
          </a>
          <div className="topbar__right">
            <a href={primaryContact.phoneHref} className="topbar__item">
              <FiPhone aria-hidden="true" /> {primaryContact.phone}
            </a>
            <a href={`mailto:${primaryContact.email}`} className="topbar__item">
              <FiMail aria-hidden="true" /> {primaryContact.email}
            </a>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar__inner">
          <Link to="/" className="brand" aria-label="VALTES – úvod">
            <img src={logo} alt="VALTES" width="96" height="56" />
          </Link>

          <nav className="nav" aria-label="Hlavní navigace">
            <NavLink to="/" end className="nav__link">Úvod</NavLink>
            <div className="nav__dropdown">
              <button
                type="button"
                className={`nav__link nav__link--btn ${servicesActive ? "active" : ""}`}
                aria-haspopup="true"
              >
                Služby <FiChevronDown aria-hidden="true" />
              </button>
              <div className="dropdown">
                {services.map((s) => (
                  <NavLink key={s.slug} to={s.path} className="dropdown__item">
                    <img src={s.image} alt="" loading="lazy" />
                    <span>
                      <strong>{s.title}</strong>
                      <small>{s.short}</small>
                    </span>
                  </NavLink>
                ))}
              </div>
            </div>
            <NavLink to="/technologie" className="nav__link">Technologie</NavLink>
            <NavLink to="/kontakt" className="nav__link">Kontakt</NavLink>
          </nav>

          <Link to="/kontakt" className="btn btn--primary btn--sm nav__cta">
            Poptat zakázku <FiArrowRight aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="burger"
            aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <div className="mobile-menu" aria-hidden={!menuOpen}>
        <nav className="mobile-menu__nav" aria-label="Mobilní navigace">
          <NavLink to="/" end>Úvod</NavLink>
          <span className="mobile-menu__label">Služby</span>
          {services.map((s) => (
            <NavLink key={s.slug} to={s.path} className="mobile-menu__sub">{s.title}</NavLink>
          ))}
          <NavLink to="/technologie">Technologie</NavLink>
          <NavLink to="/kontakt">Kontakt</NavLink>
        </nav>
        <div className="mobile-menu__contact">
          <a href={primaryContact.phoneHref}><FiPhone aria-hidden="true" /> {primaryContact.phone}</a>
          <a href={`mailto:${primaryContact.email}`}><FiMail aria-hidden="true" /> {primaryContact.email}</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
