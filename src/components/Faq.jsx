import { useState } from "react";
import "./CSS_components/Faq.css";
import womanAngola from "../images/WomanAngola.png";
import FaqItem from "./FaqItem";

function Faq() {
  const [faqAperta, setFaqAperta] = useState(null);

  const domande = [
    {
      id: 1,
      domanda:
        "Qual è la lunghezza minima dei capelli richiesta per il braiding?",
      risposta: "La lunghezza minima richiesta è di circa 10 cm.",
    },
    {
      id: 2,
      domanda: "È possibile tingere i dreadlock naturali?",
      risposta:
        "I dreadlock naturali possono essere tinti, ma è consigliato rivolgersi a un professionista.",
    },
    {
      id: 3,
      domanda: "Per quanto tempo posso tenere i dreadlock naturali?",
      risposta:
        "I dreadlock naturali possono durare molti anni e anche tutta la vita.",
    },
    {
      id: 4,
      domanda: "È possibile sciogliere i dreadlock naturali?",
      risposta:
        "I dreadlock creati con la tecnica PalmDreads possono essere sciolti senza danneggiare i capelli.",
    },
    {
      id: 5,
      domanda: "È possibile lavare i dreadlock?",
      risposta:
        "Sì, puoi lavarli usando uno shampoo adatto per la pulizia profonda.",
    },
    {
      id: 6,
      domanda:
        "Come scegliere la giusta quantità di dreadlock e il loro spessore?",
      risposta:
        "La nostra esperta ti aiuterà a scegliere quantità e spessore adatti ai tuoi capelli.",
    },
  ];

  return (
    <div id="faq" className="faq-flexbox-parent">
      <img src={womanAngola} alt="Donna con dreadlock" />

      <nav>
        <ul>
          {domande.map((faq, index) => (
            <FaqItem
              key={faq.id}
              domanda={faq.domanda}
              risposta={faq.risposta}
              aperta={faqAperta === index}
              onToggle={() => setFaqAperta(faqAperta === index ? null : index)}
            />
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Faq;
