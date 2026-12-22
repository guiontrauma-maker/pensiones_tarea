
import { useState } from "react";
import {
  UsersRound,
  Info,
  Phone,
  CalendarDays,
  Ban,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import "./Contacto.css";

// Número de WhatsApp del asesor.
// Cuando lo tengas, escribe el número con código de país, sin + ni espacios.
const WHATSAPP_NUMBER = "";

type Respuestas = Record<string, string>;

const etapas = [
  {
    numero: "1",
    titulo: "DATOS Y NECESIDAD",
    inicio: 1,
    fin: 7,
  },
  {
    numero: "2",
    titulo: "FILTRO DE INTERÉS Y VIABILIDAD",
    inicio: 8,
    fin: 12,
  },
  {
    numero: "3",
    titulo: "INTERÉS EN LA ASESORÍA",
    inicio: 13,
    fin: 17,
  },
];

const preguntas = [
  {
    id: "q5",
    numero: 5,
    texto: "¿Actualmente ya estás pensionado(a)?",
    opciones: ["Sí", "No"],
  },
  {
    id: "q6",
    numero: 6,
    texto: "¿Qué trámite deseas realizar?",
    opciones: [
      "Aumento de mi pensión",
      "Tramitar mi pensión por primera vez",
      "Tuve problemas para pensionarme anteriormente",
    ],
  },
  {
    id: "q7",
    numero: 7,
    texto: "Si ya estás pensionado(a), ¿qué situación deseas resolver?",
    opciones: [
      "Quiero revisar si mi pensión puede mejorar",
      "Tengo dudas sobre el monto que recibo",
      "Tengo un problema con mi resolución o pago",
      "Otro",
    ],
  },
  {
    id: "q8",
    numero: 8,
    texto: "¿Qué tan pronto te gustaría iniciar tu trámite pensionario?",
    opciones: [
      "Inmediatamente",
      "Próximos 30 días",
      "Próximos 3 meses",
      "Solamente estoy investigando",
    ],
  },
  {
    id: "q9",
    numero: 9,
    texto:
      "¿Cuentas actualmente con semanas cotizadas ante el IMSS o años de servicio ante el ISSSTE?",
    opciones: [
      "Sí, los tengo identificados",
      "Sí, pero desconozco la cantidad",
      "No estoy seguro(a)",
      "No cuento con ellos",
    ],
  },
  {
    id: "q10",
    numero: 10,
    texto: "¿Tienes actualmente una relación laboral activa?",
    opciones: [
      "Sí, estoy trabajando y cotizando",
      "Sí, pero no estoy cotizando",
      "No trabajo actualmente",
      "Soy trabajador independiente",
    ],
  },
  {
    id: "q11",
    numero: 11,
    texto: "¿Has consultado anteriormente tu situación pensionaria?",
    opciones: [
      "Sí, tengo una resolución o cálculo",
      "Sí, pero no me dieron una solución",
      "No, nunca",
      "Busco una segunda opinión",
    ],
  },
  {
    id: "q12",
    numero: 12,
    texto: "¿Cuentas con documentación para revisar tu situación?",
    opciones: [
      "Sí, tengo NSS, CURP y semanas cotizadas",
      "Tengo algunos documentos",
      "Necesito ayuda para obtenerlos",
      "No tengo documentación disponible",
    ],
  },
  {
    id: "q13",
    numero: 13,
    texto:
      "Si tu caso es viable, ¿estarías dispuesto(a) a iniciar un proceso de asesoría?",
    opciones: [
      "Sí, quiero comenzar",
      "Sí, después de conocer el procedimiento",
      "Necesito analizarlo",
      "Por ahora solo quiero información",
    ],
  },
  {
    id: "q14",
    numero: 14,
    texto:
      "¿Estarías dispuesto(a) a pagar por un servicio profesional si se confirma que tu caso es viable?",
    opciones: [
      "Sí, conociendo costos y condiciones",
      "Depende del resultado de la evaluación",
      "Primero necesito conocer los beneficios",
      "Busco un servicio gratuito",
    ],
  },
  {
    id: "q15",
    numero: 15,
    texto: "¿Tienes disponibilidad para recibir una llamada de un asesor?",
    opciones: [
      "Hoy mismo",
      "En 24 a 48 horas",
      "Durante esta semana",
      "Prefiero WhatsApp",
    ],
  },
  {
    id: "q16",
    numero: 16,
    texto: "¿Quién toma la decisión de contratar este servicio?",
    opciones: [
      "Yo",
      "Yo junto con mi pareja o familia",
      "Debo consultarlo con otra persona",
      "Aún no considero contratar",
    ],
  },
  {
    id: "q17",
    numero: 17,
    texto: "¿Cuál es tu principal objetivo al solicitar esta asesoría?",
    opciones: [
      "Aumentar el monto de mi pensión",
      "Obtener mi pensión por primera vez",
      "Resolver un problema que me impide pensionarme",
      "Conocer si tengo derecho a una pensión",
      "Solo recopilar información",
    ],
  },
];

const preguntasPorEtapa = [
  preguntas.slice(0, 3),
  preguntas.slice(3, 8),
  preguntas.slice(8, 13),
];

function Contacto() {
  const [etapa, setEtapa] = useState(0);

  const [datos, setDatos] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    edad: "",
  });

  const [respuestas, setRespuestas] = useState<Respuestas>({});
  const [otro, setOtro] = useState("");
  const [enviado, setEnviado] = useState(false);

  const actualizarDato = (campo: string, valor: string) => {
    setDatos((actuales) => ({
      ...actuales,
      [campo]: valor,
    }));
  };

  const actualizarRespuesta = (id: string, valor: string) => {
    setRespuestas((actuales) => ({
      ...actuales,
      [id]: valor,
    }));
  };

  // PREPARAR Y ABRIR WHATSAPP CON TODA LA INFORMACIÓN
  const finalizarCuestionario = () => {
    const respuestasTexto = preguntas
      .map((pregunta) => {
        let respuesta = respuestas[pregunta.id] || "Sin respuesta";

        if (pregunta.id === "q7" && respuesta === "Otro") {
          respuesta += otro.trim()
            ? `: ${otro.trim()}`
            : ": Sin especificar";
        }

        return `${pregunta.numero}. ${pregunta.texto}\nRespuesta: ${respuesta}`;
      })
      .join("\n\n");

    const mensaje = `
¡NUEVO CUESTIONARIO DE INGRESO!
MI PENSIÓN SEGURA

DATOS PERSONALES

1. Nombre completo: ${datos.nombre || "No proporcionado"}
2. Correo electrónico: ${datos.correo || "No proporcionado"}
3. Número telefónico / WhatsApp: ${datos.telefono || "No proporcionado"}
4. Edad: ${datos.edad || "No proporcionada"}

RESPUESTAS DEL CUESTIONARIO

${respuestasTexto}

`;

    const mensajeCodificado = encodeURIComponent(mensaje);

    const numero = WHATSAPP_NUMBER.trim().replace(/\D/g, "");

    const enlaceWhatsApp = numero
      ? `https://wa.me/${numero}?text=${mensajeCodificado}`
      : `https://wa.me/?text=${mensajeCodificado}`;

    window.open(enlaceWhatsApp, "_blank", "noopener,noreferrer");

    setEnviado(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const siguiente = () => {
    if (etapa < 2) {
      setEtapa((actual) => actual + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finalizarCuestionario();
    }
  };

  const anterior = () => {
    if (etapa > 0) {
      setEtapa((actual) => actual - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const reiniciar = () => {
    setEtapa(0);

    setDatos({
      nombre: "",
      correo: "",
      telefono: "",
      edad: "",
    });

    setRespuestas({});
    setOtro("");
    setEnviado(false);
  };

  return (
    <main className="contacto-page">
      {/* ENCABEZADO */}
      <section className="contacto-hero">
        <div className="contacto-hero-iconos">
          <UsersRound size={75} strokeWidth={1.5} />
        </div>

        <div className="contacto-hero-linea" />

        <div className="contacto-hero-texto">
          <h1>
            CUESTIONARIO DE INGRESO Y
            <br />
            FILTRO DE PROSPECTOS PENSIONARIOS
          </h1>

          <p>
            Datos, situación pensionaria e intención de contratar asesoría
          </p>
        </div>
      </section>

      {/* CUESTIONARIO */}
      <section className="contacto-cuestionario">
        {enviado ? (
          <div className="contacto-finalizado">
            <CheckCircle2 size={65} />

            <h2>¡Cuestionario completado!</h2>

            <p>
              Has terminado de responder el cuestionario. Se ha preparado
              un mensaje con tus datos y respuestas para compartirlo por
              WhatsApp con un asesor.
            </p>

            <button type="button" onClick={reiniciar}>
              Volver a comenzar
            </button>
          </div>
        ) : (
          <>
            <div className="contacto-progreso">
              <div className="contacto-progreso-texto">
                <strong>ETAPA {etapa + 1} DE 3</strong>

                <span>
                  {etapas[etapa].inicio}–{etapas[etapa].fin} de 17 preguntas
                </span>
              </div>

              <div className="contacto-progreso-fondo">
                <div
                  className="contacto-progreso-avance"
                  style={{ width: `${((etapa + 1) / 3) * 100}%` }}
                />
              </div>
            </div>

            <div className="contacto-etapa-titulo">
              <span>{etapas[etapa].numero}</span>
              <h2>{etapas[etapa].titulo}</h2>
            </div>

            {/* ETAPA 1 */}
            {etapa === 0 && (
              <div className="contacto-panel">
                <div className="contacto-datos-grid">
                  <label className="contacto-campo">
                    <span>1. Nombre completo:</span>

                    <input
                      type="text"
                      value={datos.nombre}
                      onChange={(e) =>
                        actualizarDato("nombre", e.target.value)
                      }
                      placeholder="Escribe tu nombre completo"
                    />
                  </label>

                  <label className="contacto-campo">
                    <span>2. Correo electrónico:</span>

                    <input
                      type="email"
                      value={datos.correo}
                      onChange={(e) =>
                        actualizarDato("correo", e.target.value)
                      }
                      placeholder="ejemplo@correo.com"
                    />
                  </label>

                  <label className="contacto-campo">
                    <span>3. Número telefónico / WhatsApp:</span>

                    <input
                      type="tel"
                      value={datos.telefono}
                      onChange={(e) =>
                        actualizarDato("telefono", e.target.value)
                      }
                      placeholder="Tu número de contacto"
                    />
                  </label>

                  <label className="contacto-campo">
                    <span>4. Edad:</span>

                    <input
                      type="number"
                      min="18"
                      max="120"
                      value={datos.edad}
                      onChange={(e) =>
                        actualizarDato("edad", e.target.value)
                      }
                      placeholder="Tu edad"
                    />
                  </label>
                </div>

                {preguntasPorEtapa[0].map((pregunta) => (
                  <div className="contacto-pregunta" key={pregunta.id}>
                    <h3>
                      {pregunta.numero}. {pregunta.texto}
                    </h3>

                    <div className="contacto-opciones">
                      {pregunta.opciones.map((opcion) => (
                        <label className="contacto-opcion" key={opcion}>
                          <input
                            type="radio"
                            name={pregunta.id}
                            value={opcion}
                            checked={respuestas[pregunta.id] === opcion}
                            onChange={() =>
                              actualizarRespuesta(pregunta.id, opcion)
                            }
                          />

                          <span>{opcion}</span>
                        </label>
                      ))}
                    </div>

                    {pregunta.id === "q7" &&
                      respuestas.q7 === "Otro" && (
                        <input
                          className="contacto-otro"
                          type="text"
                          placeholder="Especifica tu situación"
                          value={otro}
                          onChange={(e) => setOtro(e.target.value)}
                        />
                      )}
                  </div>
                ))}
              </div>
            )}

            {/* ETAPA 2 */}
            {etapa === 1 && (
              <div className="contacto-panel">
                {preguntasPorEtapa[1].map((pregunta) => (
                  <div className="contacto-pregunta" key={pregunta.id}>
                    <h3>
                      {pregunta.numero}. {pregunta.texto}
                    </h3>

                    <div className="contacto-opciones contacto-opciones-grid">
                      {pregunta.opciones.map((opcion) => (
                        <label className="contacto-opcion" key={opcion}>
                          <input
                            type="radio"
                            name={pregunta.id}
                            value={opcion}
                            checked={respuestas[pregunta.id] === opcion}
                            onChange={() =>
                              actualizarRespuesta(pregunta.id, opcion)
                            }
                          />

                          <span>{opcion}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ETAPA 3 */}
            {etapa === 2 && (
              <div className="contacto-panel">
                {preguntasPorEtapa[2].map((pregunta) => (
                  <div className="contacto-pregunta" key={pregunta.id}>
                    <h3>
                      {pregunta.numero}. {pregunta.texto}
                    </h3>

                    <div className="contacto-opciones">
                      {pregunta.opciones.map((opcion) => (
                        <label className="contacto-opcion" key={opcion}>
                          <input
                            type="radio"
                            name={pregunta.id}
                            value={opcion}
                            checked={respuestas[pregunta.id] === opcion}
                            onChange={() =>
                              actualizarRespuesta(pregunta.id, opcion)
                            }
                          />

                          <span>{opcion}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="contacto-informacion">
                  <Info size={42} />

                  <strong>
                    Con tus respuestas podremos identificar si cumples con
                    el perfil ideal para recibir una asesoría personalizada.
                  </strong>
                </div>
              </div>
            )}

            {/* BOTONES */}
            <div className="contacto-navegacion">
              {etapa > 0 ? (
                <button
                  type="button"
                  className="contacto-btn-anterior"
                  onClick={anterior}
                >
                  <ChevronLeft size={20} />
                  Anterior
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                className="contacto-btn-siguiente"
                onClick={siguiente}
              >
                {etapa === 2 ? "Finalizar cuestionario" : "Siguiente"}

                {etapa === 2 ? (
                  <CheckCircle2 size={20} />
                ) : (
                  <ChevronRight size={20} />
                )}
              </button>
            </div>
          </>
        )}
      </section>

      {/* CLASIFICACIÓN COMERCIAL */}
      <section className="contacto-clasificacion">
        <div className="contacto-clasificacion-titulo">
          <span>★</span>
          <h2>CLASIFICACIÓN COMERCIAL DEL PROSPECTO</h2>
        </div>

        <div className="contacto-tarjetas">
          <article className="contacto-tarjeta contacto-caliente">
            <h3>A. CALIENTE</h3>

            <p>
              Quiere iniciar pronto, tiene documentación o disposición para
              obtenerla, acepta evaluar costos y está disponible para contacto.
            </p>

            <div className="contacto-accion">
              <Phone size={34} />

              <strong>
                Acción:
                <br />
                Llamada prioritaria
              </strong>
            </div>
          </article>

          <article className="contacto-tarjeta contacto-interesado">
            <h3>B. INTERESADO</h3>

            <p>
              Tiene una necesidad real, pero requiere conocer el procedimiento,
              revisar documentos o consultar la decisión.
            </p>

            <div className="contacto-accion">
              <CalendarDays size={34} />

              <strong>
                Acción:
                <br />
                Seguimiento cercano
              </strong>
            </div>
          </article>

          <article className="contacto-tarjeta contacto-exploratorio">
            <h3>C. EXPLORATORIO</h3>

            <p>
              No tiene urgencia y principalmente busca información.
            </p>

            <div className="contacto-accion">
              <Info size={34} />

              <strong>
                Acción:
                <br />
                Seguimiento informativo, sin prioridad inmediata
              </strong>
            </div>
          </article>

          <article className="contacto-tarjeta contacto-no-calificado">
            <h3>D. NO CALIFICADO / BAJA PRIORIDAD</h3>

            <p>
              No muestra interés en avanzar, no acepta evaluación del servicio
              o no hay información suficiente para identificar una necesidad.
            </p>

            <div className="contacto-accion">
              <Ban size={34} />

              <strong>
                Acción:
                <br />
                No priorizar; permitir reevaluación si cambia su situación
              </strong>
            </div>
          </article>
        </div>
      </section>

      {/* AVISO FINAL */}
      <section className="contacto-advertencia">
        

        <div className="contacto-advertencia-linea" />

        <p>
          La clasificación es comercial y preliminar. No determina por sí sola
          la elegibilidad legal ni garantiza un aumento o concesión de pensión.
          Todo caso requiere revisión documental y evaluación individual.
        </p>
      </section>
    </main>
  );
}

export default Contacto;
