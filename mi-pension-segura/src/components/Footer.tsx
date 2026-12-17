
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <div>
          <h2>Mi Pensión Segura</h2>
          <p>Tu tranquilidad comienza con información clara.</p>
          <p>Orientación humana y personalizada.</p>
        </div>

        <div className="footer-enlaces">
          <h3>Explora nuestro sitio</h3>
          <Link to="/">Inicio</Link>
          <Link to="/pensiones">Tipos de pensión</Link>
          <Link to="/requisitos">Requisitos</Link>
          <Link to="/tramites">Guía de trámites</Link>
          <Link to="/contacto">Contacto</Link>
        </div>
      </div>

      <div className="footer-final">
        <p>© {new Date().getFullYear()} Mi Pensión Segura.</p>
      </div>
    </footer>
  );
}

export default Footer;
