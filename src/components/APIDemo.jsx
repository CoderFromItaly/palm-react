import { useEffect, useState } from "react";

function ApiDemo() {
  const [utenti, setUtenti] = useState([]);
  const [caricamento, setCaricamento] = useState(true);
  const [errore, setErrore] = useState("");

  useEffect(() => {
    async function caricaUtenti() {
      try {
        const risposta = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!risposta.ok) {
          throw new Error("Errore nella risposta dell'API");
        }

        const dati = await risposta.json();
        setUtenti(dati);
      } catch (error) {
        setErrore("Non è stato possibile caricare gli utenti.");
      } finally {
        setCaricamento(false);
      }
    }

    caricaUtenti();
  }, []);

  if (caricamento) {
    return <p>Caricamento...</p>;
  }

  if (errore) {
    return <p>{errore}</p>;
  }

  return (
    <section>
      <h1>Utenti caricati dall'API</h1>

      <ul>
        {utenti.map((utente) => (
          <li key={utente.id}>
            {utente.name} - {utente.email}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ApiDemo;
