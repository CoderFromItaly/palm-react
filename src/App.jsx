/*import Header from "./components/Header";
import { useState } from "react";
import InfoBox from "./components/InfoBox";
function App() {
  const [aperto, setAperto] = useState(false);

  function onToggle() {
    setAperto(!aperto);
  }
  return (
    <>
      <Header />

      <main>
        <InfoBox aperto={aperto} onToggle={onToggle} />
      </main>
    </>
  );
}

export default App;
*/
/*
import { useState } from "react";
import FavoriteButton from "./components/FavoriteButton";
function App() {
  const [preferito, setPreferito] = useState(false);
  function togglePreferito() {
    setPreferito(!preferito);
  }
  return (
    <main>
      <FavoriteButton preferito={preferito} onToggle={togglePreferito} />
    </main>
  );
}
export default App;
*/
/*
import TreatmentCard from "./components/TreatmentCard";

const trattamenti = [
  {
    id: 1,
    titolo: "Creazione Dreadlock",
    descrizione: "Inizia il tuo viaggio.",
    prezzo: "120€",
  },
  {
    id: 2,
    titolo: "Manutenzione",
    descrizione: "Mantieni la tua identità.",
    prezzo: "60€",
  },

  {
    id: 3,
    titolo: "Playstation",
    descrizione: "Gioco per svagarsi",
    prezzo: "100€",
  },
];
function App() {
  return (
    <main>
      {trattamenti.map((trattamento) => (
        <TreatmentCard
          key={trattamento.id}
          id={trattamento.id}
          titolo={trattamento.titolo}
          descrizione={trattamento.descrizione}
          prezzo={trattamento.prezzo}
        />
      ))}
    </main>
  );
}

export default app;
*/
/*
import { useState } from "react";

function ContactForm() {
  const [email, setEmail] = useState("");

  function aggiornaMail(e) {
    setEmail(e.target.value);
  }
  return (
    <form>
      <label htmlFor="email">EMail</label>
      <input type="email" id="email" value={email} onChange={aggiornaMail} />
      <p>La tua email è :{email}</p>
    </form>
  );
}
export default ContactForm;
*/
/*
import { useState, useEffect } from "react";

function Counter() {
  const [numero, setNumero] = useState(0);

  useEffect(() => {
    document.title = `Conteggio: ${numero}`;
  }, [numero]);

  return (
    <section>
      <p>Numero: {numero}</p>

      <button onClick={() => setNumero(numero + 1)}>
        Aumenta
      </button>
    </section>
  );
}

export default Counter;
*/
/*----------------------------------------------

Giorni 1–6 da applicare al progetto
1. Componenti e JSX
Crea questi componenti:
- Header
- Hero
- Services
- Faq
- ContactForm
- Footer
Poi importali e visualizzali dentro App.jsx.


*/
import { Routes, Route } from "react-router";
import Home from "./components/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Services from "./components/Services";
import Faq from "./components/Faq";
import ContactForm from "./components/ContactForm";
import ApiDemo from "./components/ApiDemo";
function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servizi" element={<Services />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contatti" element={<ContactForm />} />
        <Route path="/api-demo" element={<ApiDemo />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
/*
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Faq from "./components/Faq";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import Welcome from "./components/Welcome";
import Counter from ":/components/Counter""
function App() {
  return (
    <>
      <Header />
      <main>
        <Welcome />
        <Hero />
        <Services />
        <Faq />
        <ContactForm />
        <Counter />
      </main>
      <Footer />
    </>
  );
}
export default App;
*/
/*
2. Props
Rendi riutilizzabile ServiceCard.

Ogni card riceverà:
- titolo;
- descrizione;
- prezzo;
- testoBottone;
- eventualmente un’immagine.
3. Stato e click
Crea una FAQ interattiva:
- clic sulla domanda;
- compare la risposta;
- il bottone cambia testo oppure icona.
4. Array e .map()
Crea un array di servizi:
const servizi = [
  {
    id: 1,
    titolo: "Creazione Dreadlock",
    descrizione: "Inizia il tuo viaggio.",
    prezzo: "120€",
  },
];
Poi usa .map() per generare automaticamente le card.
5. Form controllato
Crea ContactForm con:
- nome;
- email;
- messaggio;
- useState;
- value;
- onChange.
Mostra anche quello che l’utente sta scrivendo.
6. useEffect
Fai questi due esercizi:

Esercizio 1

Un componente Welcome che cambia il titolo della scheda una sola volta:
document.title = "Palm Dreads";
Esercizio 2

Un componente Counter con:
- numero;
- bottone Aumenta;
- useEffect;
- titolo della scheda aggiornato:
Conteggio: 0
Conteggio: 1
Conteggio: 2
Questi due li hai già praticamente completati.
Progetto di domani
Ti consiglio di rifare PalmDreads in React come sito per prenotare un appuntamento:
- header;
- hero;
- tre servizi;
- sezione “Perché sceglierci”;
- FAQ interattiva;
- form contatti;
- footer;
- layout responsive.
È il progetto più utile per te perché conosci già il design e puoi concentrarti su React.

-------------------------------------------------

*/
