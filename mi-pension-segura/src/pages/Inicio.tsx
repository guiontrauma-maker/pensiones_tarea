
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  HeartHandshake,
  FileText,
  CheckCircle2,
  Clock
} from "lucide-react";

import "./Inicio.css";

const WHATSAPP_NUMBER = "";

const slides = [
  {
    etiqueta: "Estamos aquí para ayudarte",
    titulo: "Tu pensión, tus derechos y tu tranquilidad.",
    descripcion:
      "Conoce las opciones que existen para ti. Te ayudamos a comprender tu pensión de una manera sencilla y cercana.",
    imagen: "/images/portada-1.jpg",
    alt: "Familia compartiendo un momento agradable."
  },
  {
    etiqueta: "Información clara para tu futuro",
    titulo: "Prepara tu futuro con mayor tranquilidad.",
    descripcion:
      "Conoce los requisitos y los pasos que puedes seguir para comprender mejor tu proceso de pensión.",
    imagen: "/images/portada-2.jpg",
    alt: "Mujer adulta sonriendo."
  },
  {
    etiqueta: "Orientación humana y personalizada",
    titulo: "No tienes que resolver tus dudas a solas.",
    descripcion:
      "Estamos aquí para orientarte y ayudarte a conocer las alternativas que podrían corresponder a tu situación.",
    imagen: "/images/portada-3.jpg",
    alt: "Personas adultas compartiendo y conversando."
  }
];

const pensiones = [
  {
    nombre: "IMSS",
    descripcion:
      "Conoce información general sobre las pensiones del Instituto Mexicano del Seguro Social.",
    imagen: "/images/imss.jpg",
    alt: "Personal de salud en un entorno médico."
  },
  {
    nombre: "ISSSTE",
    descripcion:
      "Explora información sobre las opciones de pensión para trabajadores del Estado.",
    imagen: "/images/issste.jpg",
    alt: "Espacio de oficinas."
  },
  {
    nombre: "Pensión Bienestar",
    descripcion:
      "Conoce información general sobre el programa de apoyo para personas adultas mayores.",
    imagen: "/images/bienestar.jpg",
    alt: "Personas adultas mayores compartiendo."
  }
];

const imagenOrientacion = "/images/orientacion.jpg";

function Inicio() {
  const [slideActual, setSlideActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  // Carrusel automático.
  useEffect(() => {
    const reducirMovimiento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (pausado || reducirMovimiento) return;

    const intervalo = window.setInterval(() => {
      setSlideActual((anterior) => (anterior + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(intervalo);
  }, [pausado]);

  const anterior = () => {
    setSlideActual(
      (actual) => (actual - 1 + slides.length) % slides.length
    );
  };

  const siguiente = () => {
    setSlideActual((actual) => (actual + 1) % slides.length);
  };

  const abrirWhatsApp = () => {
    if (!WHATSAPP_NUMBER) {
      alert("El número de WhatsApp se agregará próximamente.");
      return;
    }

    const mensaje = encodeURIComponent(
      "Hola, me interesa recibir asesoría gratuita sobre mis opciones de pensión."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const slide = slides[slideActual];

  return (
    <main className="inicio">

      {/* HERO PRINCIPAL CON CARRUSEL */}
      <section className="hero">

        <div className="hero-fondo">
          <img
            key={slide.imagen}
            src={slide.imagen}
            alt={slide.alt}
            className="hero-imagen"
          />
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-decoracion hero-circulo"></div>
        <div className="hero-decoracion hero-circulo-dos"></div>

        <div className="hero-contenido" key={slideActual}>
          <span className="hero-etiqueta">{slide.etiqueta}</span>

          <h1>{slide.titulo}</h1>

          <p>{slide.descripcion}</p>

          <div className="hero-botones">
            <Link to="/pensiones" className="hero-boton-principal">
              Quiero conocer mis opciones
              <ArrowRight size={22} />
            </Link>
          </div>

          <div className="hero-confianza">
            <ShieldCheck size={23} />
            Orientación humana y personalizada
          </div>
        </div>

        {/* CONTROLES DEL CARRUSEL */}
        <div className="hero-controles">
          <button onClick={anterior} aria-label="Fotografía anterior">
            <ChevronLeft />
          </button>

          <div className="hero-puntos">
            {slides.map((item, indice) => (
              <button
                key={item.titulo}
                className={slideActual === indice ? "punto activo" : "punto"}
                onClick={() => setSlideActual(indice)}
                aria-label={`Mostrar diapositiva ${indice + 1}`}
                aria-current={slideActual === indice ? "true" : undefined}
              />
            ))}
          </div>

          <button onClick={siguiente} aria-label="Fotografía siguiente">
            <ChevronRight />
          </button>

          <button
            className="hero-pausa"
            onClick={() => setPausado(!pausado)}
            aria-label={pausado ? "Reanudar carrusel" : "Pausar carrusel"}
          >
            {pausado ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </div>
      </section>

      {/* FRANJA DE CONFIANZA */}
      <section className="franja-confianza">
        <div className="confianza-elemento">
          <ShieldCheck size={30} />
          <span>Información clara</span>
        </div>

        <div className="confianza-elemento">
          <HeartHandshake size={30} />
          <span>Orientación personalizada</span>
        </div>

        <div className="confianza-elemento">
          <FileText size={30} />
          <span>Conoce tus opciones</span>
        </div>
      </section>

      {/* TIPOS DE PENSIÓN */}
      <section className="seccion-pensiones">
        <div className="seccion-encabezado">
          <span className="seccion-etiqueta">
            CONOCE TUS ALTERNATIVAS
          </span>

          <h2>¿Qué tipo de pensión estás buscando?</h2>

          <p>
            Cada persona tiene una situación diferente.
            Conoce las opciones y encuentra información
            que te ayude a resolver tus dudas.
          </p>
        </div>

        <div className="pensiones-grid">
          {pensiones.map((pension) => (
            <article className="pension-card" key={pension.nombre}>
              <div className="pension-imagen">
                <img
                  src={pension.imagen}
                  alt={pension.alt}
                  loading="lazy"
                />
              </div>

              <div className="pension-contenido">
                <h3>{pension.nombre}</h3>

                <p>{pension.descripcion}</p>

                <Link to="/pensiones" className="pension-enlace">
                  Conocer más
                  <ArrowRight size={20} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECCIÓN DE ORIENTACIÓN */}
      <section className="seccion-orientacion">
        <div className="orientacion-imagen">
          <img
            src={imagenOrientacion}
            alt="Personas adultas compartiendo un momento agradable."
            loading="lazy"
          />
        </div>

        <div className="orientacion-contenido">
          <span className="seccion-etiqueta">
            ESTAMOS PARA ACOMPAÑARTE
          </span>

          <h2>Entender tu pensión puede ser más sencillo.</h2>

          <p>
            Sabemos que los trámites y términos relacionados
            con las pensiones pueden generar muchas dudas.
          </p>

          <p>
            Por eso queremos ofrecerte información sencilla
            y facilitar el contacto con una persona que pueda
            orientarte de acuerdo con tu situación.
          </p>

          <Link to="/pensiones" className="boton-secundario">
            Explorar información
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* CÓMO PODEMOS AYUDARTE */}
      <section className="seccion-pasos">
        <div className="seccion-encabezado">
          <span className="seccion-etiqueta">COMIENZA AQUÍ</span>

          <h2>¿Cómo podemos orientarte?</h2>

          <p>
            Conoce cómo puedes comenzar a resolver tus dudas
            sobre las opciones de pensión.
          </p>
        </div>

        <div className="pasos-grid">
          <article className="paso-card">
            <span className="paso-numero">01</span>
            <div className="paso-icono">
              <FileText size={32} />
            </div>
            <h3>Conoce tus opciones</h3>
            <p>
              Consulta información general sobre IMSS,
              ISSSTE y Pensión Bienestar.
            </p>
          </article>

          <article className="paso-card">
            <span className="paso-numero">02</span>
            <div className="paso-icono">
              <MessageCircle size={32} />
            </div>
            <h3>Solicita orientación</h3>
            <p>
              Comparte tus dudas y solicita que un asesor
              se comunique contigo.
            </p>
          </article>

          <article className="paso-card">
            <span className="paso-numero">03</span>
            <div className="paso-icono">
              <CheckCircle2 size={32} />
            </div>
            <h3>Resuelve tus dudas</h3>
            <p>
              Recibe una explicación de las alternativas
              que podrían corresponder a tu situación.
            </p>
          </article>
        </div>
      </section>

      {/* LLAMADO FINAL A LA ACCIÓN */}
      <section className="inicio-cta">
        <div className="cta-icono">
          <Clock size={42} />
        </div>

        <div className="cta-contenido">
          <h2>Tu tranquilidad comienza con información clara.</h2>

          <p>
            Da el primer paso y conoce más sobre tus opciones
            de pensión. Estamos aquí para orientarte.
          </p>
        </div>

        <div className="cta-botones">
          <Link to="/contacto" className="cta-boton">
            Solicitar orientación
            <ArrowRight size={20} />
          </Link>

          <button className="cta-whatsapp" onClick={abrirWhatsApp}>
            <MessageCircle size={21} />
            Asesoría gratis
          </button>
        </div>
      </section>
    </main>
  );
}

export default Inicio;
