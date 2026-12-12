import imgObrabeni from "../Images/Sluzby-uvod/obrabeni.webp";
import imgZamecnicke from "../Images/Sluzby-uvod/zamecnicke.webp";
import imgSvareni from "../Images/Sluzby-uvod/svareni.webp";
import imgDokumentace from "../Images/Sluzby-uvod/dokumentace.webp";
import imgObrabeni1 from "../Images/Obrabeni/obrabeni1.webp";
import imgObrabeni2 from "../Images/Obrabeni/obrabeni2.webp";
import imgSvarovani1 from "../Images/Svarovani/Svarovani1.webp";
import imgZamprace1 from "../Images/Zamprace/zamprace1.webp";
import imgTechdokum1 from "../Images/Techdokum/techdokum1.webp";

import imgTm6i from "../Images/technologie/cnc-soustruh-hurco-tm6i.webp";
import imgVmx1 from "../Images/technologie/cnc-freza-hurco-vmx1.webp";
import imgVm1 from "../Images/technologie/cnc-freza-hurco-vm1.webp";
import imgSoustruh from "../Images/technologie/soustruh.webp";
import imgPila from "../Images/technologie/pila.webp";
import imgSvarovani from "../Images/technologie/svarovani.webp";
import imgVrtacka from "../Images/technologie/vrtacka.webp";

export const SITE_URL = "https://valtes.cz";

export const company = {
  name: "VALTES s.r.o.",
  tagline: "Zakázkové obrábění na míru.",
  ico: "177 08 893",
  dic: "CZ17708893",
  provozovna: {
    street: "Za Mlýnem 351",
    city: "463 11 Liberec",
    full: "Za Mlýnem 351, 463 11 Liberec",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=Za+Ml%C3%BDnem+351%2C+463+11+Liberec",
    mapsEmbed:
      "https://www.google.com/maps?q=Za+Ml%C3%BDnem+351,+463+11+Liberec&z=16&output=embed",
  },
  fakturace: {
    street: "Aloisina výšina 643/130",
    city: "460 15 Liberec",
  },
  linkedin: "https://www.linkedin.com/company/valtes-s-r-o/",
};

export const people = [
  {
    name: "Dominik Lauko",
    role: "Vedoucí výroby / poptávky",
    phone: "+420 734 331 217",
    phoneHref: "tel:+420734331217",
    email: "dominik.lauko@valtes.cz",
    primary: true,
  },
  {
    name: "Ing. Jiří Jakoubě",
    role: "Jednatel",
    phone: "+420 776 551 423",
    phoneHref: "tel:+420776551423",
    email: "jiri.jakoube@valtes.cz",
  },
];

export const primaryContact = people[0];

export const services = [
  {
    slug: "obrabeni",
    path: "/obrabeni",
    title: "Obrábění",
    short: "CNC i konvenční soustružení a frézování kusových dílů a malých sérií.",
    image: imgObrabeni,
    seo: "CNC soustružení a frézování na zakázku v Liberci. Kusová a malosériová výroba z oceli, nerezu, litiny, plastu i speciálních materiálů.",
    intro:
      "Obrábění je hlavní pilíř naší výroby. Soustružené a frézované díly vyrábíme podle vašeho výkresu, od jednoho kusu po malé série.",
    blocks: [
      {
        title: "Soustružení",
        image: imgObrabeni1,
        points: [
          "Pro soustružení využíváme CNC soustruh Hurco TM6i i konvenční hrotový soustruh.",
          "Zajišťujeme zakázkovou až malosériovou výrobu.",
          "Soustružíme železo, nerez, plast a litinu, po konzultaci i speciální materiály.",
        ],
      },
      {
        title: "Frézování",
        image: imgObrabeni2,
        points: [
          "Pro frézování využíváme CNC 3osá vertikální obráběcí centra Hurco VMX1 a VM1.",
          "Frézujeme železo, nerez, plast a litinu i další speciální materiály.",
          "Kusová výroba, prototypy i malé série s opakovatelnou přesností.",
        ],
      },
    ],
    machines: ["hurco-tm6i", "hurco-vmx1", "hurco-vm1", "sv-18ra"],
  },
  {
    slug: "zamprace",
    path: "/zamprace",
    title: "Zámečnické práce",
    short: "Stavební zámečnické konstrukce, montáže a povrchové úpravy.",
    image: imgZamecnicke,
    seo: "Zámečnické práce v Liberci: schody, plošiny, zábradlí, kryté stání, ohýbání plechu a povrchové úpravy.",
    intro:
      "Zámečnické práce rozšiřují naši výrobu. Díly opracujeme podle vašich požadavků a postaráme se i o montáž a povrchovou úpravu.",
    blocks: [
      {
        title: "Na co se specializujeme",
        image: imgZamprace1,
        points: [
          "Montáž dílů a polotovarů, především stavební zámečnické konstrukce: schody, plošiny, zábradlí, kryté stání a podobně.",
          "Povrchové úpravy: zinkování, lakování, černění, externě kalení, nitridace a cementace.",
          "Montáž přímo na zakázce.",
          "Ohýbání plechových výrobků, například klempířských prvků.",
        ],
      },
    ],
    machines: ["pila", "svarovani", "vrtacka"],
  },
  {
    slug: "svarovani",
    path: "/svarovani",
    title: "Svařování",
    short: "Svařování oceli, nerezu i hliníku metodami MMA a TIG AC/DC.",
    image: imgSvareni,
    seo: "Svařování černé oceli, nerezu a hliníku v Liberci metodami MMA a TIG AC/DC, do rozměru 2000 × 2000 mm, i u zákazníka.",
    intro:
      "Máme zázemí, které vám dodá kvalitně svařené komponenty z běžné i nerezové oceli a z hliníku.",
    blocks: [
      {
        title: "Co umíme",
        image: imgSvarovani1,
        points: [
          "Svařování kusových dílů a malých sérií invertorem ALFA IN PEGAS 200 AC/DC PULSE PFC.",
          "Svařujeme především černou ocel, nerez a hliník, metodami MMA a TIG AC/DC.",
          "Standardně do velikosti 2000 × 2000 mm, větší rozměry po domluvě.",
          "Zajistíme veškerou povrchovou úpravu.",
          "Po domluvě svařujeme i u zákazníka (opravy dílů, montáž).",
        ],
      },
    ],
    machines: ["svarovani"],
  },
  {
    slug: "techdokum",
    path: "/techdokum",
    title: "Technická dokumentace",
    short: "Nemáte výkres? Připravíme dokumentaci podle vašich požadavků.",
    image: imgDokumentace,
    seo: "Zpracování technické dokumentace pro výrobu dílů. Nemáte výkres? Společně připravíme podklady a specifikace.",
    intro:
      "Podkladem pro každou výrobu je technická dokumentace. Když žádnou nemáte, postaráme se o ni.",
    blocks: [
      {
        title: "Jak to probíhá",
        image: imgTechdokum1,
        points: [
          "Sejdeme se a projdeme, co potřebujete vyrobit.",
          "Společně vyřešíme potřebné podklady a specifikace.",
          "Dokumentaci zajistíme a díl rovnou vyrobíme.",
        ],
      },
    ],
    machines: [],
  },
];

export const machines = [
  {
    id: "hurco-tm6i",
    category: "CNC soustružení",
    name: "CNC soustruh Hurco TM6i",
    image: imgTm6i,
    isNew: true,
    specs: [
      ["Max. průměr soustružení", "320 mm"],
      ["Max. délka soustružení", "215 mm"],
      ["Průměr sklíčidla", "150 mm"],
      ["Max. otáčky vřetene", "6 000 ot./min"],
      ["Max. hmotnost obrobku", "350 kg"],
      ["Max. průměr tyče", "45 mm"],
    ],
  },
  {
    id: "hurco-vmx1",
    category: "CNC frézování",
    name: "Vertikální obráběcí centrum Hurco VMX1",
    image: imgVmx1,
    isNew: true,
    specs: [
      ["Pojezdy X / Y / Z", "660 × 355 × 457 mm"],
      ["Upínací plocha stolu", "760 × 355 mm"],
      ["Otáčky vřetene", "10 000 ot./min"],
      ["Max. zatížení stolu", "340 kg"],
    ],
  },
  {
    id: "hurco-vm1",
    category: "CNC frézování",
    name: "Vertikální obráběcí centrum Hurco VM1",
    image: imgVm1,
    imageCover: true,
    isNew: true,
    specs: [
      ["Pojezdy X / Y / Z", "660 × 355 × 457 mm"],
      ["Upínací plocha stolu", "760 × 355 mm"],
      ["Otáčky vřetene", "8 000 ot./min"],
      ["Max. zatížení stolu", "340 kg"],
    ],
  },
  {
    id: "sv-18ra",
    category: "Konvenční soustružení",
    name: "Hrotový soustruh SV-18RA/1000",
    image: imgSoustruh,
    specs: [
      ["Max. délka soustružení", "1 000 mm"],
      ["Průměr soustružení nad ložem", "380 mm"],
      ["Točný průměr nad suportem", "215 mm"],
      ["Vrtání vřetena", "41 mm"],
    ],
  },
  {
    id: "pila",
    category: "Dělení materiálu",
    name: "Pásová pila Pilous ARG220 Plus",
    image: imgPila,
    specs: [
      ["Max. délka pro řezání", "3 000 mm"],
      ["Rozsah řezných úhlů", "−45° až +60°, 90°"],
      ["Čtvercový materiál", "200 mm / 90° · 155 mm / +45° · 135 mm / −45° · 95 mm / +60°"],
      ["Kruhový materiál", "200 mm / 90° · 130 mm / +45° · 115 mm / −45° · 65 mm / +60°"],
      ["Obdélníkový materiál", "250 × 140 mm / 90° · 160 × 125 mm / +45° · 150 × 70 mm / −45° · 100 × 60 mm / +60°"],
    ],
  },
  {
    id: "svarovani",
    category: "Svařování",
    name: "Svařovací invertor ALFA IN PEGAS 200 AC/DC PULSE PFC",
    image: imgSvarovani,
    specs: [
      ["Rozměr svařenců", "standardně do 2000 × 2000 mm"],
      ["Materiály", "uhlíková ocel, nerezová ocel, hliník"],
      ["Metody", "MMA a TIG AC/DC"],
      ["Povrchová úprava", "po domluvě"],
    ],
  },
  {
    id: "vrtacka",
    category: "Vrtání",
    name: "Sloupová vrtačka",
    image: imgVrtacka,
    specs: [
      ["Průměr otvorů", "1–40 mm, závity dle požadavku"],
      ["Materiály", "ocel, nerez, plast i dřevo"],
      ["Profily", "hranoly, kulatiny, jekly, ploché tyče a další"],
    ],
  },
];

export const machineById = (id) => machines.find((m) => m.id === id);

export const benefits = [
  {
    title: "Flexibilita",
    text: "Přizpůsobíme se požadavkům na míru a zakázky řešíme rychle a operativně.",
    icon: "flex",
  },
  {
    title: "Výroba až 24/7",
    text: "Když to zakázka vyžaduje, zajistíme výrobu nepřetržitě.",
    icon: "clock",
  },
  {
    title: "20+ let praxe",
    text: "Naši lidé mají ve strojírenství víc než dvacet let zkušeností.",
    icon: "expert",
  },
  {
    title: "Vlastní sklad materiálu",
    text: "Materiál máme skladem. Pokud chcete, můžete dodat vlastní.",
    icon: "stock",
  },
  {
    title: "Odvoz k zákazníkovi",
    text: "Hotové díly vám dovezeme sami nebo zajistíme externí dopravu.",
    icon: "truck",
  },
  {
    title: "Kontrola kvality",
    text: "Každý výrobek kontrolujeme, aby splnil stanovené parametry.",
    icon: "check",
  },
];
