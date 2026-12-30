import { useEffect, useState } from "react";

function FavouriteButton({ servizioId }) {
  const chiave = `preferito-${servizioId}`;

  const [preferito, setPreferito] = useState(() => {
    return localStorage.getItem(chiave) === "true";
  });

  useEffect(() => {
    localStorage.setItem(chiave, String(preferito));
  }, [chiave, preferito]);

  return (
    <button onClick={() => setPreferito(!preferito)}>
      {preferito ? "Rimuovi dai preferiti" : "Salva nei preferiti"}
    </button>
  );
}

export default FavouriteButton;
