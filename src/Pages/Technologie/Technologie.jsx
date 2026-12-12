import React from "react";
import Seo from "../../Components/Seo";
import { PageHero, SectionHead, MachineCard, CtaBand } from "../../Components/Blocks";
import { machines } from "../../data/site";

const Technologie = () => {
  const cnc = machines.filter((m) => m.isNew);
  const rest = machines.filter((m) => !m.isNew);

  return (
    <>
      <Seo
        title="Technologie a strojní vybavení"
        description="Strojní vybavení VALTES: CNC soustruh Hurco TM6i, vertikální obráběcí centra Hurco VMX1 a VM1, hrotový soustruh, pásová pila, svařovací invertor a sloupová vrtačka."
        path="/technologie"
      />
      <PageHero
        eyebrow="Technologie"
        title="Strojní vybavení pro nejlepší výsledky"
        intro="Stroje udržujeme vždy v perfektním stavu a obsluhují je lidé s desítkami let zkušeností. Nově obrábíme na CNC strojích Hurco."
      >
        <div className="hero-tags">
          <span>CNC soustružení</span>
          <span>CNC frézování</span>
          <span>Konvenční obrábění</span>
          <span>Dělení materiálu</span>
          <span>Svařování MMA / TIG</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="CNC" title="CNC obrábění" text="Soustruh a dvě vertikální obráběcí centra Hurco pro přesné kusové i malosériové díly." />
          <div className="machines machines--3">
            {cnc.map((m) => (
              <MachineCard key={m.id} machine={m} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHead eyebrow="Dílna" title="Konvenční obrábění, řezání a svařování" />
          <div className="machines machines--2">
            {rest.map((m) => (
              <MachineCard key={m.id} machine={m} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Nevíte, jestli váš díl zvládneme?" text="Pošlete nám výkres a rozměry. Rádi poradíme s technologií i materiálem." />
    </>
  );
};

export default Technologie;
