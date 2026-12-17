
import { Link } from "react-router-dom";
import {
  Clock,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">

        {/* LOGO Y DESCRIPCIÓN */}
        <div className="footer-marca">
          <div className="footer-logo">
            <img
              src="/images/logo.png"
              alt="Logo Mi Pensión Segura"
            />
          </div>

          <h2>RESPALDO PLENO</h2>

          <p>
            
pensiones integrales y acompañamiento en tu jubilación
          </p>

          <p>
            Orientación humana y personalizada para tu futuro.
          </p>
        </div>

        {/* HORARIO */}
        <div className="footer-horario">
          <h3>
            <Clock size={21} />
            Horario de atención
          </h3>

          <div className="footer-horario-item">
            <span>Lunes a viernes</span>
            <strong>9:00 a. m. – 6:00 p. m.</strong>
          </div>

          <div className="footer-horario-item">
            <span>Sabados y Domingos</span>
            <strong>Cerrado</strong>
          </div>

          <p className="footer-nota">
            Estamos para orientarte y resolver tus dudas.
          </p>
        </div>

        {/* ENLACES */}
        <div className="footer-enlaces">
          <h3>Explora nuestro sitio</h3>

          <Link to="/">Inicio</Link>
          <Link to="/pensiones">Tipos de pensión</Link>
          <Link to="/requisitos">Requisitos</Link>
          <Link to="/tramites">Guía de trámites</Link>
          <Link to="/contacto">Contacto</Link>
        </div>

        {/* CONTACTO */}
        <div className="footer-contacto">
          <h3>Contáctanos</h3>

          <p>
            <Phone size={19} />
            <span>Teléfono: </span>
          </p>

          <p>
            <Mail size={19} />
            <span>Correo: </span>
          </p>

          <p>
            <MapPin size={19} />
            <span>Atención y orientación personalizada</span>
          </p>
        </div>

      </div>

      {/* PARTE INFERIOR */}
      <div className="footer-final">
        <p>
          © {new Date().getFullYear()} Mi Pensión Segura. Todos los derechos reservados.
        </p>

        <div className="footer-legales">
          <Link to="/privacidad">Aviso de privacidad</Link>
          <span>|</span>
          <Link to="/terminos">Términos y condiciones</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
