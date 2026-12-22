
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, MessageCircle } from "lucide-react";
import "./Header.css";

const WHATSAPP_NUMBER = "";

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  const abrirWhatsApp = () => {
    if (!WHATSAPP_NUMBER) {
      alert("El número de WhatsApp todavía no está configurado.");
      return;
    }

    const mensaje = encodeURIComponent(
      "Hola, me gustaría recibir asesoría gratuita sobre mi pensión."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`,
      "_blank",
      "noopener,noreferrer"
    );

    cerrarMenu();
  };

  const enlaces = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Tipos de pensión", ruta: "/pensiones" },
  { nombre: "Requisitos", ruta: "/requisitos" },
  { nombre: "Preguntas frecuentes", ruta: "/preguntas" },
  { nombre: "Contacto", ruta: "/contacto" },
];

  return (
    <header className="header">
      <div className="header-contenido">

        <NavLink to="/" className="header-marca" onClick={cerrarMenu}>
          <span className="marca-logo">
            <img
              src="/images/logo.png"
              alt="Logo de Respaldo Pleno"
            />
          </span>

          <span className="marca-texto">
            <strong>RESPALDO PLENO</strong>
            <small>
              pensiones integrales y acompañamiento en tu jubilación
            </small>
          </span>
        </NavLink>

        <button
          className="menu-movil"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          aria-controls="navegacion-principal"
        >
          {menuAbierto ? <X /> : <Menu />}
        </button>

        <nav
          id="navegacion-principal"
          className={`navegacion ${menuAbierto ? "abierta" : ""}`}
        >
          {enlaces.map((enlace) => (
            <NavLink
              key={enlace.ruta}
              to={enlace.ruta}
              end={enlace.ruta === "/"}
              onClick={cerrarMenu}
              className={({ isActive }) =>
                isActive ? "enlace activo" : "enlace"
              }
            >
              {enlace.nombre}
            </NavLink>
          ))}

          <button
            type="button"
            className="boton-asesoria"
            onClick={abrirWhatsApp}
          >
            <MessageCircle size={19} />
            <span>Asesoría gratis</span>
          </button>
        </nav>

      </div>
    </header>
  );
}

export default Header;
