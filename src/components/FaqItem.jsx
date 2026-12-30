function FaqItem({ domanda, risposta, aperta, onToggle }) {
  return (
    <li>
      <button type="button" onClick={onToggle}>
        <span>{domanda}</span>
        <span>{aperta ? "−" : "+"}</span>
      </button>

      {aperta && <p className="faq-answer">{risposta}</p>}
    </li>
  );
}

export default FaqItem;
