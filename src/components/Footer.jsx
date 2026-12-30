import "./CSS_components/Footer.css";
import whatsApp from "../images/Whatsapp.jpg";
import mail from "../images/Mail.jpg";
function Footer() {
  return (
    <>
      <footer className="site-footer">
        <img src={whatsApp} alt="Whatsapp Footer" />
        <img src={mail} alt="Mail Footer" />
        <p>Solo su appuntamento</p>
        <p>Site by me</p>
      </footer>
    </>
  );
}
export default Footer;
