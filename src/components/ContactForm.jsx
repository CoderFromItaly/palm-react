import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import "./CSS_components/ContactForm.css";

function ContactForm() {
  const [formData, setFormData] = useState({
    nome: "",
    tel: "",
    email: "",
    messaggio: "",
  });

  const [errori, setErrori] = useState({});
  const [inviato, setInviato] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((datiPrecedenti) => ({
      ...datiPrecedenti,
      [name]: value,
    }));

    setInviato(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nuoviErrori = {};

    if (!formData.nome.trim()) {
      nuoviErrori.nome = "Inserisci il nome.";
    }

    if (!formData.tel.trim()) {
      nuoviErrori.tel = "Inserisci il numero di telefono.";
    }

    if (!formData.email.trim()) {
      nuoviErrori.email = "Inserisci l'e-mail.";
    } else if (!formData.email.includes("@")) {
      nuoviErrori.email = "Inserisci un'e-mail valida.";
    }

    if (!formData.messaggio.trim()) {
      nuoviErrori.messaggio = "Scrivi un messaggio.";
    }

    setErrori(nuoviErrori);

    if (Object.keys(nuoviErrori).length > 0) {
      return;
    }

    const { error } = await supabase.from("messaggi").insert([
      {
        nome: formData.nome,
        tel: formData.tel,
        email: formData.email,
        messaggio: formData.messaggio,
      },
    ]);

    if (error) {
      console.error("Errore database:", error);
      alert(`Errore: ${error.message}`);
      return;
    }

    setInviato(true);
    alert("Messaggio salvato correttamente!");
  }

  return (
    <>
      <div id="contatti" className="contact-form-flex-padre">
        <section>
          <h4>Hai ancora qualche domanda?</h4>

          <p>
            Se hai una richiesta molto particolare o vuoi semplicemente ottenere
            una consulenza, sentiti libero di lasciarci un messaggio e ti
            risponderemo il prima possibile.
          </p>
        </section>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            name="nome"
            type="text"
            value={formData.nome}
            onChange={handleChange}
          />
          {errori.nome && <p className="errore">{errori.nome}</p>}

          <label htmlFor="tel">Numero di telefono</label>
          <input
            id="tel"
            name="tel"
            type="tel"
            value={formData.tel}
            onChange={handleChange}
          />
          {errori.tel && <p className="errore">{errori.tel}</p>}

          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errori.email && <p className="errore">{errori.email}</p>}

          <label htmlFor="messaggio">Messaggio</label>
          <textarea
            id="messaggio"
            name="messaggio"
            value={formData.messaggio}
            onChange={handleChange}
          ></textarea>
          {errori.messaggio && <p className="errore">{errori.messaggio}</p>}

          <button type="submit">Invia Messaggio</button>

          {inviato && (
            <p className="successo">Messaggio inviato correttamente!</p>
          )}
        </form>
      </div>

      <div className="contact-preview">
        <h3>Quello che stai scrivendo:</h3>
        <p>Nome: {formData.nome || "—"}</p>
        <p>Telefono: {formData.tel || "—"}</p>
        <p>E-mail: {formData.email || "—"}</p>
        <p>Messaggio: {formData.messaggio || "—"}</p>
      </div>
    </>
  );
}

export default ContactForm;
