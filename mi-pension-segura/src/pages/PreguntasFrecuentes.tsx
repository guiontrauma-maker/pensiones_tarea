
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  MessageCircleQuestion,
  ShieldCheck,
  UserRoundCheck,
  ClipboardList,
  HeartHandshake,
  CircleHelp
} from "lucide-react";

import "./PreguntasFrecuentes.css";


const preguntas = [
  {
    categoria: "servicio",
    pregunta: "¿Qué es Respaldo Pleno?",
    respuesta:
      "Respaldo Pleno es un proyecto informativo creado para ayudarte a comprender mejor los temas relacionados con tu pensión. Buscamos explicarte las opciones, requisitos y conceptos de una manera sencilla y facilitar el contacto con una persona que pueda orientarte."
  },
  {
    categoria: "servicio",
    pregunta: "¿Respaldo Seguro pertenece al IMSS o al ISSSTE?",
    respuesta:
      "No. Respaldp Seguro es un proyecto independiente y no representa al IMSS, al ISSSTE ni a otra institución gubernamental. Nuestro propósito es brindar información general y facilitar la orientación sobre temas de pensiones."
  },
  {
    categoria: "servicio",
    pregunta: "¿Puedo recibir orientación aunque todavía no esté cerca de pensionarme?",
    respuesta:
      "¡Claro! No es necesario que estés próximo a retirarte. Conocer con anticipación las opciones y los requisitos puede ayudarte a prepararte y tomar decisiones con mayor información."
  },
  {
    categoria: "asesoria",
    pregunta: "¿En qué consiste la asesoría?",
    respuesta:
      "Es un espacio para conocer tus dudas y explicarte, de acuerdo con la información que compartas, qué aspectos de tu situación de pensión puedes revisar. La intención es que comprendas mejor tus opciones y sepas qué pasos podrías considerar."
  },
  {
    categoria: "asesoria",
    pregunta: "¿La asesoría tiene algún costo?",
    respuesta:
      "La orientación inicial que ofrece el proyecto es gratuita. Su finalidad es ayudarte a resolver tus primeras dudas y brindarte información para que puedas conocer mejor tus opciones."
  },
  {
    categoria: "asesoria",
    pregunta: "¿Cómo puedo solicitar una asesoría?",
    respuesta:
      "Puedes realizar un formulario y compartir tus datos básicos y el horario en el que prefieres que se comuniquen contigo. Así podrás solicitar que una persona se ponga en contacto para orientarte."
  },
  {
    categoria: "asesoria",
    pregunta: "¿Qué información necesito proporcionar?",
    respuesta:
      "Para iniciar, puedes compartir tu nombre, un medio de contacto, el tipo de pensión sobre el que deseas recibir orientación y una breve descripción de tus dudas. No es necesario enviar contraseñas, datos bancarios ni información confidencial."
  },
  {
    categoria: "asesoria",
    pregunta: "¿Puedo solicitar ayuda si no conozco mi régimen de pensión?",
    respuesta:
      "Sí. No necesitas conocer todos los términos ni saber de antemano a qué régimen perteneces. Puedes explicar lo que sabes sobre tu situación y plantear tus dudas para recibir una orientación inicial."
  },
  {
    categoria: "confianza",
    pregunta: "¿Mis datos personales estarán protegidos?",
    respuesta:
      "Es importante compartir únicamente la información necesaria para solicitar orientación. Evita enviar contraseñas, datos bancarios o documentos sensibles por medios que no hayas verificado. Antes de proporcionar información adicional, confirma quién la recibirá y para qué será utilizada."
  },
  {
    categoria: "confianza",
    pregunta: "¿La asesoría garantiza que obtendré una pensión?",
    respuesta:
      "No. Ninguna orientación puede garantizar por sí sola la autorización de una pensión ni un monto determinado. La resolución depende de los requisitos, semanas cotizadas, régimen y evaluación de la institución correspondiente."
  },
  {
    categoria: "confianza",
    pregunta: "¿La orientación sustituye los trámites oficiales?",
    respuesta:
      "No. La información y orientación que se proporciona no sustituye los procedimientos ni las resoluciones del IMSS, ISSSTE u otras instituciones. Para realizar trámites o confirmar información oficial, siempre debes acudir a la institución correspondiente."
  }
];

const categorias = [
  {
    id: "todas",
    nombre: "Todas las preguntas",
    descripcion: "Consulta todas nuestras respuestas.",
    icono: CircleHelp
  },
  {
    id: "servicio",
    nombre: "Sobre el proyecto",
    descripcion: "Conoce quiénes somos y qué hacemos.",
    icono: MessageCircleQuestion
  },
  {
    id: "asesoria",
    nombre: "Sobre la asesoría",
    descripcion: "Cómo funciona y cómo solicitarla.",
    icono: UserRoundCheck
  },
  {
    id: "confianza",
    nombre: "Confianza y seguridad",
    descripcion: "Información importante antes de contactarnos.",
    icono: ShieldCheck
  }
];

function PreguntasFrecuentes() {
  const [categoriaActiva, setCategoriaActiva] = useState("todas");
  const [preguntaAbierta, setPreguntaAbierta] = useState<number | null>(0);

  const preguntasFiltradas = preguntas
    .map((pregunta, indice) => ({ ...pregunta, indice }))
    .filter((pregunta) =>
      categoriaActiva === "todas"
        ? true
        : pregunta.categoria === categoriaActiva
    );

  const cambiarCategoria = (categoria: string) => {
    setCategoriaActiva(categoria);
    setPreguntaAbierta(null);
  };

  return (
    <div className="faq-page">

      {/* INTRODUCCIÓN VISUAL */}
      <section className="faq-intro">
        <div className="faq-intro-contenido">
          <span className="faq-etiqueta">
            <MessageCircleQuestion size={18} />
            ESTAMOS PARA ORIENTARTE
          </span>

          <h1>
            Tus dudas merecen
            <span> respuestas claras.</span>
          </h1>

          <p>
            Sabemos que hablar sobre pensiones puede generar muchas preguntas.
            Aquí encontrarás información sobre nuestro servicio de asesoría y
            cómo podemos acompañarte durante este proceso.
          </p>

          <a href="#preguntas" className="faq-intro-boton">
            Encuentra tu respuesta
            <ArrowRight size={20} />
          </a>

          <div className="faq-intro-nota">
            <ShieldCheck size={21} />
            <span>Información sencilla para que puedas decidir con mayor claridad.</span>
          </div>
        </div>

        <div className="faq-intro-imagen">
          <img
            src="/images/portada-2.jpg"
            alt="Mujer adulta sonriendo."
          />

          <div className="faq-imagen-mensaje">
            <HeartHandshake size={27} />
            <div>
              <strong>Estamos contigo</strong>
              <span>Resolver tus dudas es el primer paso.</span>
            </div>
          </div>
        </div>
      </section>

      {/* FRANJA DE CONFIANZA */}
      <section className="faq-franja">
        <div>
          <MessageCircleQuestion size={30} />
          <p>
            <strong>Pregunta con confianza.</strong>
            <span> No necesitas conocer todos los términos sobre pensiones.</span>
          </p>
        </div>

        <div>
          <UserRoundCheck size={30} />
          <p>
            <strong>Orientación cercana.</strong>
            <span> Queremos ayudarte a comprender tus opciones.</span>
          </p>
        </div>

        <div>
          <ShieldCheck size={30} />
          <p>
            <strong>Información clara.</strong>
            <span> Conoce los alcances y límites de nuestro servicio.</span>
          </p>
        </div>
      </section>

      {/* PREGUNTAS INTERACTIVAS */}
      <section className="faq-contenido" id="preguntas">
        <div className="faq-encabezado">
          <span className="faq-subtitulo">TE AYUDAMOS A RESOLVERLAS</span>
          <h2>¿Qué te gustaría saber?</h2>
          <p>
            Selecciona el tema que te interesa y consulta las respuestas
            a las preguntas más comunes.
          </p>
        </div>

        <div className="faq-layout">

          <aside className="faq-categorias">
            <h3>Explora por tema</h3>

            <div className="faq-categorias-lista">
              {categorias.map((categoria) => {
                const Icono = categoria.icono;

                return (
                  <button
                    key={categoria.id}
                    type="button"
                    className={`faq-categoria ${
                      categoriaActiva === categoria.id ? "activa" : ""
                    }`}
                    onClick={() => cambiarCategoria(categoria.id)}
                  >
                    <span className="faq-categoria-icono">
                      <Icono size={23} />
                    </span>

                    <span className="faq-categoria-texto">
                      <strong>{categoria.nombre}</strong>
                      <small>{categoria.descripcion}</small>
                    </span>

                    <ArrowRight size={18} className="faq-categoria-flecha" />
                  </button>
                );
              })}
            </div>

            <div className="faq-ayuda-lateral">
              <img
                src="/images/portada-1.jpg"
                alt="Familia compartiendo un momento agradable."
              />

              <div>
                <strong>¿No encuentras lo que buscas?</strong>
                <p>
                  Puedes contactarnos y compartir la duda que tienes.
                </p>
        
              </div>
            </div>
          </aside>

          <div className="faq-preguntas">
            <div className="faq-preguntas-top">
              <div>
                <span>PREGUNTAS Y RESPUESTAS</span>
                <h3>
                  {categoriaActiva === "todas"
                    ? "Preguntas frecuentes"
                    : categorias.find((c) => c.id === categoriaActiva)?.nombre}
                </h3>
              </div>

              <span className="faq-contador">
                {preguntasFiltradas.length} preguntas
              </span>
            </div>

            <div className="faq-acordeon">
              {preguntasFiltradas.map((pregunta) => {
                const abierta = preguntaAbierta === pregunta.indice;

                return (
                  <article
                    className={`faq-item ${abierta ? "abierta" : ""}`}
                    key={pregunta.indice}
                  >
                    <button
                      type="button"
                      className="faq-pregunta"
                      aria-expanded={abierta}
                      onClick={() =>
                        setPreguntaAbierta(
                          abierta ? null : pregunta.indice
                        )
                      }
                    >
                      <span>{pregunta.pregunta}</span>

                      <span className="faq-toggle">
                        <ChevronDown size={22} />
                      </span>
                    </button>

                    {abierta && (
                      <div className="faq-respuesta">
                        <p>{pregunta.respuesta}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {preguntasFiltradas.length === 0 && (
              <p className="faq-sin-resultados">
                No se encontraron preguntas en esta categoría.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* CIERRE Y CONTACTO */}
      <section className="faq-cierre">
        <div className="faq-cierre-texto">
          <span>SEGUIMOS AQUÍ PARA AYUDARTE</span>
          <h2>
            ¿Todavía tienes
            <strong> alguna duda?</strong>
          </h2>
          <p>
            Cada situación es diferente. Si necesitas orientación sobre tu
            caso, puedes ponerte en contacto con nosotros.
          </p>

        
        </div>

        <div className="faq-cierre-icono">
          <ClipboardList size={100} strokeWidth={1.2} />
          <MessageCircleQuestion size={48} />
        </div>
      </section>

    </div>
  );
}

export default PreguntasFrecuentes;
