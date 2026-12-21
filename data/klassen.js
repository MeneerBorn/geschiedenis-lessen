// ── Klassen en hun slides ───────────────────────────────────────────────────
// Een deck toevoegen: zet een regel onder de juiste klas.
//   titel       — wat leerlingen zien
//   beschrijving — korte uitleg eronder (onderwerp, paragraaf, Hoofdvraag…)
//   onderwerp   — decks met hetzelfde onderwerp staan bij elkaar
//   id          — korte naam voor in de link (bijv. "britse-rijk")
//   slides      — eigen selectie van slides als afbeeldingen (zie Britse Rijk)
//   OF slidesId — het hele Google Slides-deck tonen; het ID uit de link:
//                 docs.google.com/presentation/d/<DIT STUK>/edit
//   kleur       — var(--tab-a) t/m var(--tab-f)
//
// toetsstof (per klas): bericht dat verschijnt zodra een leerling de klas kiest.
//   kop (groen) en tekst (zwart) eronder.
//   Weglaten of leeg laten = geen bericht.
//
// Leerlingen zien een deck alleen als het in Drive gedeeld is met
// "Iedereen met de link" (Kijker).

const KLASSEN = [
  {
    id: "5havo",
    naam: "5 havo",
    toetsstof: {
      kop: "Dit moet je leren voor toetsweek 2:",
      tekst: "H1 t/m H10, HC Het Britse Rijk en 1.1 van HC Duitsland",
    },
    decks: [
      {
        id: "britse-rijk",
        titel: "Het Britse Rijk",
        beschrijving: "Bekijk de stof per les",
        onderwerp: "Historische context: het Britse rijk",
        kleur: "var(--tab-a)",
        // Eigen selectie: alleen kaarten en lesstof-slides, als afbeelding.
        // Afbeeldingen staan in slides/5havo/britse-rijk/
        slides: [
          { img: "01.jpg", deel: "Paragraaf 1.1: Amerikaanse koloniën (1585-1833)", titel: "Kaart: het Britse rijk" },
          { img: "02.jpg", deel: "Paragraaf 1.1: Amerikaanse koloniën (1585-1833)", titel: "Kaart: de dertien koloniën in 1775" },
          { img: "03.jpg", deel: "Paragraaf 1.1: Amerikaanse koloniën (1585-1833)", titel: "Hoe ontstonden rond 1600 de eerste Amerikaanse koloniën?" },
          { img: "04.jpg", deel: "Paragraaf 1.1: Amerikaanse koloniën (1585-1833)", titel: "Hoe werkte de economie in de dertien koloniën?" },
          { img: "05.jpg", deel: "Paragraaf 1.1: Amerikaanse koloniën (1585-1833)", titel: "Kaart: de driehoekshandel" },
          { img: "06.jpg", deel: "Paragraaf 1.1: Amerikaanse koloniën (1585-1833)", titel: "Hoe werden de Amerikaanse koloniën onafhankelijk?" },
          { img: "07.jpg", deel: "Paragraaf 1.1: Amerikaanse koloniën (1585-1833)", titel: "Hoe werd in de Verenigde Staten de slavernij afgeschaft?" },
          { img: "08.jpg", deel: "Paragraaf 1.2: India en het Britse rijk", titel: "Kaart: het Britse rijk rond 1886" },
          { img: "09.jpg", deel: "Paragraaf 1.2: India en het Britse rijk", titel: "Hoe werd India onderdeel van het Britse rijk?" },
          { img: "10.jpg", deel: "Paragraaf 1.2: India en het Britse rijk", titel: "Hoe kregen de Britten meer macht in India?" },
          { img: "11.jpg", deel: "Paragraaf 1.2: India en het Britse rijk", titel: "Hoe reageerden de Indiase mensen op de Britse macht?" },
          { img: "12.jpg", deel: "Paragraaf 1.3: Sociaal-economische ontwikkelingen in het thuisland (1750-1900)", titel: "Welke invloed hadden de Britse koloniën op de industriële revolutie in Engeland?" },
          { img: "13.jpg", deel: "Paragraaf 1.3: Sociaal-economische ontwikkelingen in het thuisland (1750-1900)", titel: "Wat was het industrieel kapitalisme in Groot-Brittannië?" },
          { img: "14.jpg", deel: "Paragraaf 1.3: Sociaal-economische ontwikkelingen in het thuisland (1750-1900)", titel: "Wat waren de gevolgen van de industrialisatie voor de Britse samenleving?" },
        ],
      },
      {
        id: "duitsland",
        titel: "Duitsland in Europa",
        beschrijving: "Bekijk de stof per les",
        onderwerp: "Historische context: Duitsland in Europa (1918-1991)",
        kleur: "var(--tab-b)",
        // Afbeeldingen staan in slides/5havo/duitsland/ (bron: slides 7, 17, 23, 28, 32 van het deck)
        slides: [
          { img: "01.jpg", deel: "Paragraaf 2.1: De opkomst van nazi-Duitsland (1918-1945)", titel: "Hoe eindigde voor Duitsland de Eerste Wereldoorlog?" },
          { img: "02.jpg", deel: "Paragraaf 2.1: De opkomst van nazi-Duitsland (1918-1945)", titel: "Welke problemen kreeg de Republiek van Weimar?" },
          { img: "03.jpg", deel: "Paragraaf 2.1: De opkomst van nazi-Duitsland (1918-1945)", titel: "Waarom werd het nationaalsocialisme populair in Duitsland?" },
          { img: "04.jpg", deel: "Paragraaf 2.1: De opkomst van nazi-Duitsland (1918-1945)", titel: "Hoe greep Hitler de macht in Duitsland?" },
          { img: "05.jpg", deel: "Paragraaf 2.1: De opkomst van nazi-Duitsland (1918-1945)", titel: "Wat waren de gevolgen van Hitlers machtsgreep?" },
        ],
      },
    ],
  },
];
