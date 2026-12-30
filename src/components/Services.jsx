import "./CSS_components/Services.css";
import ServiceCard from "./ServiceCard";

import dreadsFredy from "../images/Dreads Fredy-HD.png";
import dreadsMabululu from "../images/Dreads Mabululu-HD.png";
import gelsonDala from "../images/Gelson Dala-HD.png";

function Services() {
  const servizi = [
    {
      id: 1,
      titolo: "Treccia Dreadlock",
      descrizione:
        "Dalla consultazione faccia a faccia alla selezione dello stile.",
      prezzo: "120€",
      testoBottone: "PRENOTA ORA",
      immagine: dreadsFredy,
    },
    {
      id: 2,
      titolo: "Correzione Dreadlock",
      descrizione: "Pulizia, correzione e sistemazione dei dreadlock.",
      prezzo: "90€",
      testoBottone: "PRENOTA ORA",
      immagine: dreadsMabululu,
    },
    {
      id: 3,
      titolo: "Visita a domicilio",
      descrizione: "Un’esperienza personalizzata direttamente a casa tua.",
      prezzo: "150€",
      testoBottone: "PRENOTA ORA",
      immagine: gelsonDala,
    },
    {
      id: 4,
      titolo: "Consulenza",
      descrizione: "Consulenza personalizzata sul tuo stile.",
      prezzo: "30€",
      testoBottone: "SCOPRI",
      immagine: gelsonDala,
    },
  ];

  return (
    <>
      <div id="servizi" className="nostri-servizi">
        <h1>I NOSTRI SERVIZI</h1>
      </div>

      <section className="dread-images">
        {servizi.map((servizio) => (
          <ServiceCard
            key={servizio.id}
            id={servizio.id}
            titolo={servizio.titolo}
            descrizione={servizio.descrizione}
            prezzo={servizio.prezzo}
            testoBottone={servizio.testoBottone}
            immagine={servizio.immagine}
          />
        ))}
      </section>
    </>
  );
}

export default Services;
