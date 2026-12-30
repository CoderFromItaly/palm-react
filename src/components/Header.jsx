import { Link } from "react-router";
import "./CSS_components/Header.css"; // Header.jsx
function Header() {
  return (
    <header>
      <nav className="header-palm-dread-flexbox">
        <div className="header-palm-dread-flexbox-1">
          <h1>
            <Link to="/">PALM DREADS</Link>
          </h1>
        </div>

        <div className="header-palm-dread-flexbox-2">
          <Link to="/">Principale</Link>
          <Link to="/servizi">Servizi</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contatti">Contatti</Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
