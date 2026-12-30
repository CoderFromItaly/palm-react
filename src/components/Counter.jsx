import { useEffect, useState } from "react";

function Counter() {
  const [numero, setNumero] = useState(0);
  useEffect(() => {
    document.title = `Conteggio: ${numero}`;
  }, [numero]);
  return (
    <>
      <p>Conteggio: {numero}</p>
      <button onClick={() => setNumero(numero + 1)}>Aumenta:</button>
      <button onClick={() => setNumero(numero - 1)}>Diminuisci:</button>
    </>
  );
}
export default Counter;
