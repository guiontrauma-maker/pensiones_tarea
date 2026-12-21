
import { useEffect, useState, type FormEvent, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Star
} from "lucide-react";

import "./Inicio.css";

const WHATSAPP_NUMBER = "";

const slides = [
  {
    etiqueta: "No importa si eres Ley 73 o Ley 97",
    titulo: "¿Eres pensionado o estás por retirarte?",
    descripcion:
      "Mereces conocer tus derechos y opciones para una pensión digna.",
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
    etiqueta: "¿Tienes problemas con tu pensión?",
    titulo: "No importa cuánto tiempo haya pasado.",
    descripcion:
      "Te brindamos apoyo y orientación para revisar problemas pendientes o situaciones antiguas relacionadas con tu pensión.",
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

const etapasAsesoria = [
  {
    numero: "01",
    etapa: "DIAGNÓSTICO",
    titulo: "Revisión de semanas",
    descripcion:
      "Analizamos tu reporte, tu régimen, tu fecha de baja y tu conservación de derechos."
  },
  {
    numero: "02",
    etapa: "ESTRATEGIA",
    titulo: "Plan de cotización",
    descripcion:
      "La estrategia correcta para ti con las reglas nuevas, sin dejar de cotizar."
  },
  {
    numero: "03",
    etapa: "ESTUDIO",
    titulo: "Estudio de retiro",
    descripcion:
      "Tu carpeta digital con escenarios de pensión, costos y la edad ideal para retirarte."
  },
  {
    numero: "04",
    etapa: "TRÁMITE",
    titulo: "Acompañamiento",
    descripcion:
      "Preparamos tus documentos y te guíamos hasta que recibes tu pensión."
  }
];

const resenas = [
  {
    nombre: "María González",
    iniciales: "MG",
    fecha: "31 octubre 2026",
    comentario:
      "Me explicaron con claridad las dudas que tenía sobre mi pensión. La orientación fue amable y me ayudó a entender mejor qué pasos podía seguir."
  },
  {
    nombre: "Mateo Hernandez",
    iniciales: "MH",
    fecha: "28 agosto 2026",
    comentario:
      "Recibí atención personalizada y resolvieron varias preguntas que tenía sobre mis semanas cotizadas. Agradezco que me explicaran todo de manera sencilla."
  },
  {
    nombre: "Carmen López",
    iniciales: "CL",
    fecha: "02 marzo 2026",
    comentario:
      "La información fue clara y la atención muy cordial. Ahora tengo una mejor idea de qué documentos necesito revisar para mi trámite."
  }
];

const imagenOrientacion = "/images/orientacion.jpg";

function Inicio() {
  const [slideActual, setSlideActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const [semanasCalculadora, setSemanasCalculadora] = useState(1000);
  const [edadCalculadora, setEdadCalculadora] = useState(60);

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

  // ENVÍO DEL FORMULARIO POR WHATSAPP

  const enviarFormularioWhatsApp = (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!WHATSAPP_NUMBER) {
      alert("El número de WhatsApp todavía no está configurado.");
      return;
    }

    const formulario = e.currentTarget;
    const datos = new FormData(formulario);

    const nombre = datos.get("nombre") as string;
    const correo = datos.get("correo") as string;
    const horario = datos.get("horario") as string;
    const pension = datos.get("pension") as string;
    const comentario = datos.get("comentario") as string;

    // Convierte la hora seleccionada al formato de 12 horas.
    const [horas, minutos] = horario.split(":").map(Number);
    const periodo = horas >= 12 ? "p. m." : "a. m.";
    const horaFormato12 = horas % 12 || 12;

    const horarioFormateado =
      `${horaFormato12}:${String(minutos).padStart(2, "0")} ${periodo}`;

    const mensaje = `
Hola, me gustaría recibir orientación sobre mi pensión.

Nombre: ${nombre}
Correo electrónico: ${correo}
Hora exacta de preferencia para contactarme: ${horarioFormateado}
Tipo de pensión: ${pension}
Comentario: ${comentario || "Sin comentarios adicionales"}

Quedo pendiente. Gracias.
    `;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank", "noopener,noreferrer");

    formulario.reset();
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

      {/* FRANJA DE INSTITUCIONES */}

      <section
        className="franja-confianza"
        aria-label="Instituciones de referencia"
      >
        <div className="confianza-encabezado">
          <span>AFILIADOS</span>
        </div>

        <div className="confianza-instituciones">
          <div className="confianza-institucion">
            <div className="confianza-logo-contenedor">
              <img
                src="/images/logo-gobierno-mexico.png"
                alt="Logotipo del Gobierno de México"
                className="confianza-logo"
                loading="lazy"
              />
            </div>

            <span className="confianza-nombre">
              Gobierno de México
            </span>
          </div>

          <div
            className="confianza-separador"
            aria-hidden="true"
          ></div>

          <div className="confianza-institucion">
            <div className="confianza-logo-contenedor">
              <img
                src="/images/logo-condusef.png"
                alt="Logotipo de CONDUSEF"
                className="confianza-logo"
                loading="lazy"
              />
            </div>

            <span className="confianza-nombre">
              CONDUSEF
            </span>
          </div>
        </div>
      </section>

      {/* CALCULADORA */}

      <section className="seccion-calculadora" id="calculadora">
        <div className="calculadora-contenedor">

          <div className="calculadora-introduccion">
            <span className="calculadora-etiqueta">
              CALCULADORA DE PENSIÓN
            </span>

            <h2>
              Mueve la barra y conoce tus semanas cotizadas
            </h2>

            <p>
              Selecciona tus semanas cotizadas y tu edad para conocer
              una orientación inicial sobre tu situación.
            </p>
          </div>

          <div className="calculadora-panel">

            <div className="calculadora-controles">

              <div className="calculadora-campo">
                <div className="calculadora-titulo">
                  <label htmlFor="semanas">
                    Semanas cotizadas
                  </label>

                  <strong>
                    {semanasCalculadora.toLocaleString("es-MX")} semanas
                  </strong>
                </div>

                <input
                  id="semanas"
                  type="range"
                  min="0"
                  max="2500"
                  step="50"
                  value={semanasCalculadora}
                  onChange={(e) =>
                    setSemanasCalculadora(Number(e.target.value))
                  }
                  style={{
                    "--progreso": `${(semanasCalculadora / 2500) * 100}%`
                  } as CSSProperties}
                />

                <div className="calculadora-marcas" aria-hidden="true">
                  {[500, 1000, 1500, 2000, 2500].map((marca) => (
                    <span key={marca}>
                      {marca.toLocaleString("es-MX")}
                    </span>
                  ))}
                </div>

                <p className="calculadora-ayuda">
                  La Ley 73 contempla un mínimo de 500 semanas reconocidas.
                  Cada historial de cotización es diferente.
                </p>
              </div>

              <div className="calculadora-campo calculadora-edad">
                <label htmlFor="edad">
                  ¿Qué edad tienes?
                </label>

                <select
                  id="edad"
                  value={edadCalculadora}
                  onChange={(e) =>
                    setEdadCalculadora(Number(e.target.value))
                  }
                >
                  {Array.from({ length: 12 }, (_, i) => 55 + i).map(
                    (edad) => (
                      <option key={edad} value={edad}>
                        {edad} años
                      </option>
                    )
                  )}
                </select>
              </div>

            </div>

            <div className="calculadora-resultado">

              <div className="resultado-resumen">
                <span className="resultado-etiqueta">
                  TU RESULTADO ORIENTATIVO
                </span>

                <div className="resultado-semanas">
                  {semanasCalculadora.toLocaleString("es-MX")}
                  <small>semanas cotizadas</small>
                </div>
              </div>

              <div className="resultado-mensaje">
                {semanasCalculadora >= 500 ? (
                  <>
                    <h3>
                      Has alcanzado las 500 semanas de referencia
                    </h3>

                    <p>
                      Tus semanas cumplen con el mínimo histórico de
                      referencia de la Ley 73. Es necesario revisar tu
                      régimen, edad, salario y demás requisitos.
                    </p>
                  </>
                ) : (
                  <>
                    <h3>
                      Aún no alcanzas las 500 semanas de referencia
                    </h3>

                    <p>
                      Te faltan{" "}
                      {(500 - semanasCalculadora).toLocaleString("es-MX")}{" "}
                      semanas para alcanzar esa referencia. Es importante
                      revisar tu historial de cotización.
                    </p>
                  </>
                )}

                <p className="resultado-edad">
                  {edadCalculadora >= 60
                    ? `Tu edad seleccionada es de ${edadCalculadora} años. Podemos revisar qué opciones de retiro corresponden a tu situación.`
                    : `Tu edad seleccionada es de ${edadCalculadora} años. Puedes comenzar a planear tu retiro con anticipación.`}
                </p>
              </div>

              <Link to="/contacto" className="calculadora-boton">
                Quiero revisar mi pensión
                <ArrowRight size={20} />
              </Link>

            </div>
          </div>

          <p className="calculadora-aviso">
            Esta herramienta es únicamente orientativa. No calcula el
            monto de tu pensión ni garantiza que tengas derecho a ella.
            El resultado real depende de tu régimen, semanas reconocidas,
            salario base, edad y situación ante el IMSS. Las 500 semanas
            son una referencia histórica de la Ley 73; los requisitos
            pueden variar según tu régimen y año de cotización.
          </p>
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
              <div
                className={`pension-imagen ${
                  pension.nombre === "Pensión Bienestar"
                    ? "pension-imagen-bienestar"
                    : ""
                }`}
              >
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

      {/* FORMULARIO Y OPINIONES */}

      <section className="seccion-formulario-pension">
        <div className="formulario-layout">

          <div className="formulario-pension">

            <div className="formulario-encabezado">
              <span className="seccion-etiqueta">
                ESTAMOS PARA ORIENTARTE
              </span>

              <h2>Cuéntanos un poco sobre ti</h2>

              <p>
                Déjanos tus datos y nos pondremos en contacto contigo
                para orientarte sobre tu pensión.
              </p>
            </div>

            <form onSubmit={enviarFormularioWhatsApp}>
              <div className="formulario-grid">

                <div className="formulario-campo">
                  <label htmlFor="nombre">Nombre completo *</label>

                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    placeholder="Escribe tu nombre completo"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="formulario-campo">
                  <label htmlFor="correo">Correo electrónico *</label>

                  <input
                    type="email"
                    id="correo"
                    name="correo"
                    placeholder="ejemplo@correo.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="formulario-campo">
                  <label htmlFor="horario">
                    Hora exacta de preferencia para contactarte *
                  </label>

                  <input
                    type="time"
                    id="horario"
                    name="horario"
                    required
                  />
                </div>

                <div className="formulario-campo">
                  <label htmlFor="pension">
                    ¿Qué tipo de pensión tienes o estás buscando? *
                  </label>

                  <select
                    id="pension"
                    name="pension"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Selecciona una opción
                    </option>

                    <option value="Pensión IMSS">
                      Pensión IMSS
                    </option>

                    <option value="Pensión ISSSTE">
                      Pensión ISSSTE
                    </option>

                    <option value="Pensión Bienestar">
                      Pensión Bienestar
                    </option>

                    <option value="Pensión por viudez">
                      Pensión por viudez
                    </option>

                    <option value="Pensión por incapacidad">
                      Pensión por incapacidad
                    </option>

                    <option value="Todavía no lo sé">
                      Todavía no lo sé
                    </option>

                    <option value="Otra">
                      Otra
                    </option>
                  </select>
                </div>

                <div className="formulario-campo formulario-comentario">
                  <label htmlFor="comentario">
                    ¿Hay algo más que quieras comentarnos?
                  </label>

                  <textarea
                    id="comentario"
                    name="comentario"
                    rows={4}
                    placeholder="Escribe aquí tus dudas o cuéntanos un poco sobre tu situación..."
                  />
                </div>

              </div>

              <button type="submit" className="formulario-boton">
                <MessageCircle size={21} />
                Enviar información por WhatsApp
              </button>
            </form>
          </div>

          {/* OPINIONES DE DEMOSTRACIÓN */}

          <aside className="resenas-pension">
            <div className="resenas-encabezado">
              <span className="seccion-etiqueta">
                EXPERIENCIAS
              </span>

              <h2>La tranquilidad de estar bien orientado</h2>

              <p>
                Conoce lo que las personas comparten sobre nuestro servicio 
                sobre su experiencia de orientación.
              </p>

              <span className="resenas-aviso">
                Un asesor se comunicará con usted
              </span>
            </div>

            <div className="resenas-lista">
              {resenas.map((resena) => (
                <article className="resena-card" key={resena.iniciales}>
                  <div
                    className="resena-estrellas"
                    aria-label="Cinco estrellas de ejemplo"
                  >
                    {Array.from({ length: 5 }, (_, indice) => (
                      <Star
                        key={indice}
                        size={17}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="resena-comentario">
                    “{resena.comentario}”
                  </p>

                  <div className="resena-persona">
                    <div className="resena-avatar" aria-hidden="true">
                      {resena.iniciales}
                    </div>

                    <div className="resena-datos">
                      <strong>{resena.nombre}</strong>
                      <span>{resena.fecha}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </aside>

        </div>
      </section>

      {/* SECCIÓN DE ASESORÍA */}

      <section className="seccion-asesoria" id="asesoria">
        <div className="asesoria-encabezado">
          <span className="asesoria-etiqueta">
            ASESORÍA
          </span>

          <h2>
            Con las reglas nuevas, asesorarte vale más que nunca
          </h2>

          <p>
            Un error en la fecha de baja, el salario o la modalidad
            puede costarte miles de pesos al mes de por vida.
            Te acompaño de principio a fin.
          </p>
        </div>

        <div className="asesoria-lista">
          {etapasAsesoria.map((item) => (
            <article className="asesoria-paso" key={item.numero}>
              <span className="asesoria-numero">
                {item.numero}
              </span>

              <div className="asesoria-detalle">
                <span className="asesoria-etapa">
                  {item.etapa}
                </span>

                <h3>{item.titulo}</h3>

                <p>{item.descripcion}</p>
              </div>

              <ArrowRight className="asesoria-flecha" size={25} />
            </article>
          ))}
        </div>
      </section>

      {/* ESTAMOS PARA ACOMPAÑARTE */}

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

    </main>
  );
}

export default Inicio;
