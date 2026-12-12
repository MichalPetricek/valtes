import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";
import Header from "./Components/Header";
import Footer from "./Components/Footer/Footer";
import ScrollToTop from "./Components/ScrollToTop";
import Uvod from "./Pages/Uvod/Uvod";
import Obrabeni from "./Pages/Sluzby/Obrabeni/Obrabeni";
import Zamprace from "./Pages/Sluzby/Zamprace/Zamprace";
import Svarovani from "./Pages/Sluzby/Svarovani/Svarovani";
import Techdokum from "./Pages/Sluzby/Techdokum/Techdokum";
import Technologie from "./Pages/Technologie/Technologie";
import Kontakt from "./Pages/Kontakt/Kontakt";
import NotFound from "./Pages/NotFound";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`to-top ${visible ? "is-visible" : ""}`}
      aria-label="Zpět nahoru"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <FiArrowUp aria-hidden="true" />
    </button>
  );
};

const App = () => (
  <Router>
    <Header />
    <main id="obsah">
      <ScrollToTop>
        <Routes>
          <Route path="/" element={<Uvod />} />
          <Route path="/obrabeni" element={<Obrabeni />} />
          <Route path="/zamprace" element={<Zamprace />} />
          <Route path="/svarovani" element={<Svarovani />} />
          <Route path="/techdokum" element={<Techdokum />} />
          <Route path="/technologie" element={<Technologie />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ScrollToTop>
    </main>
    <Footer />
    <BackToTop />
  </Router>
);

export default App;
