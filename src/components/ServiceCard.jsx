import FavouriteButton from "./FavouriteButton";
function ServiceCard({
  id,
  immagine,
  titolo,
  descrizione,
  prezzo,
  testoBottone,
}) {
  return (
    <article>
      {immagine && <img src={immagine} alt={titolo} />}
      <span>{titolo}</span>
      <p>{descrizione}</p>
      <p>{prezzo}</p>

      <FavouriteButton servizioId={id} />

      <button className="button-services">{testoBottone}</button>
    </article>
  );
}
export default ServiceCard;
/*
Treccia Dreadlock

        Dalla consultazione faccia a faccia e taglio di capelli prima
        dell'intrecciatura alla selezione dello stile.
        PRENOTA ORA
*/
