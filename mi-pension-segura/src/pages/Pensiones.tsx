
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Wallet,
  Files,
  Calculator,
  ClipboardCheck,
  SearchCheck,
  MessageCircle,
  BookOpen,
  Landmark,
  ShieldCheck,
  UserRound,
  CheckCircle2,
} from "lucide-react";

import "./Pensiones.css";

const opcionesPension = [
  {
    id: "imss",
    numero: "01",
    nombre: "IMSS",
    subtitulo: "Instituto Mexicano del Seguro Social",
    descripcion:
      "Consulta información sobre las pensiones relacionadas con la seguridad social y la trayectoria laboral de las personas aseguradas.",
    imagen: "/images/imss.jpg",
    alt: "Identidad visual del Instituto Mexicano del Seguro Social",
    clase: "imss",
  },
  {
    id: "issste",
    numero: "02",
    nombre: "ISSSTE",
    subtitulo:
      "Instituto de Seguridad y Servicios Sociales de los Trabajadores del Estado",
    descripcion:
      "Conoce las opciones de pensión para las personas trabajadoras al servicio del Estado y las características de sus distintos regímenes.",
    imagen: "/images/issste.jpg",
    alt: "Identidad visual del ISSSTE",
    clase: "issste",
  },
  {
    id: "bienestar",
    numero: "03",
    nombre: "Pensión Bienestar",
    subtitulo:
      "Programa para el bienestar de las personas adultas mayores",
    descripcion:
      "Infórmate sobre este programa social, su propósito y los canales oficiales para conocer sus requisitos y proceso de incorporación.",
    imagen: "/images/bienestar.jpg",
    alt: "Identidad visual de la Pensión para el Bienestar",
    clase: "bienestar",
  },
];

const conceptos = [
  {
    titulo: "Semanas cotizadas",
    descripcion:
      "Conoce qué representan dentro de tu historial de trabajo y por qué pueden ser importantes al revisar tu situación.",
    icono: CalendarDays,
    clase: "concepto-verde",
  },
  {
    titulo: "AFORE",
    descripcion:
      "Comprende qué función tiene la cuenta individual y cómo se relaciona con el ahorro para el retiro.",
    icono: Wallet,
    clase: "concepto-vino",
  },
  {
    titulo: "Régimen de pensión",
    descripcion:
      "Identifica por qué es importante conocer el régimen que corresponde a tu trayectoria y a tu institución.",
    icono: Files,
    clase: "concepto-crema",
  },
  {
    titulo: "Cálculo de pensión",
    descripcion:
      "Descubre cuáles son algunos de los datos y factores que pueden intervenir en la determinación de una pensión.",
    icono: Calculator,
    clase: "concepto-verde",
  },
];

const pasos = [
  {
    numero: "01",
    titulo: "Identifica tu situación",
    descripcion:
      "Reconoce en qué institución has cotizado o qué programa deseas consultar.",
    icono: UserRound,
  },
  {
    numero: "02",
    titulo: "Consulta tus datos",
    descripcion:
      "Revisa tu información personal, laboral y los registros relacionados con tu caso.",
    icono: SearchCheck,
  },
  {
    numero: "03",
    titulo: "Conoce tus alternativas",
    descripcion:
      "Infórmate sobre las opciones, condiciones y procedimientos que podrían corresponderte.",
    icono: BookOpen,
  },
  {
    numero: "04",
    titulo: "Aclara tus dudas",
    descripcion:
      "Busca orientación y confirma la información antes de tomar decisiones o iniciar un trámite.",
    icono: MessageCircle,
  },
];

function Pensiones() {
  return (
    <main className="pensiones-page">
      {/* =====================================
          01. NUEVO HERO: TRES CAMINOS
      ====================================== */}
      <section className="pensiones-hero">
        <div className="pensiones-hero-decoracion" aria-hidden="true">
      
          <span className="hero-linea-decorativa"></span>
        </div>

        <div className="pensiones-hero-contenido">
          <div className="pensiones-hero-texto">
            <span className="pensiones-etiqueta">
              <span className="etiqueta-punto"></span>
              RESPALDO PLENO · GUÍA DE PENSIONES
            </span>

            <h1>
              Tres caminos,
              <br />
              diferentes formas
              <br />
              de <span>pensionarte.</span>
            </h1>

            <p className="pensiones-hero-descripcion">
              Conoce las características de cada opción y descubre qué
              institución corresponde a tu situación.
            </p>

            <a href="#encuentra-tu-pension" className="hero-enlace">
              Conocer las opciones
              <ArrowDown size={20} />
            </a>
          </div>

          <div className="pensiones-hero-opciones">
            <div className="hero-opciones-encabezado">
              <span>IDENTIFICA CADA ALTERNATIVA</span>
              <span>03 OPCIONES</span>
            </div>

            {opcionesPension.map((opcion) => (
              <a
                href={`#${opcion.id}`}
                className={`hero-opcion hero-opcion-${opcion.clase}`}
                key={opcion.id}
              >
                <span className="hero-opcion-numero">
                  {opcion.numero}
                </span>

                <span className="hero-opcion-contenido">
                  <strong>{opcion.nombre}</strong>
                  <small>
                    {opcion.id === "imss"
                      ? "Seguridad social"
                      : opcion.id === "issste"
                        ? "Servicio público"
                        : "Programa social"}
                  </small>
                </span>

                <ArrowRight size={22} />
              </a>
            ))}

            <div className="hero-opciones-pie">
              <ShieldCheck size={20} />
              <span>
                Cada opción tiene características y condiciones propias.
              </span>
            </div>
          </div>
        </div>

        <div className="pensiones-hero-pie">
          <span>INFORMACIÓN PARA COMPARAR</span>
          <span className="hero-pie-separador"></span>
          <span>CLARIDAD PARA DECIDIR</span>
        </div>
      </section>

      {/* =====================================
          02. ENCUENTRA INFORMACIÓN PARA TI
      ====================================== */}
      <section
        className="encuentra-pension seccion-pensiones"
        id="encuentra-tu-pension"
      >
        <div className="seccion-encabezado encuentra-encabezado">
          <span className="seccion-etiqueta">
            ENCUENTRA INFORMACIÓN PARA TI
          </span>

          <h2>¿Qué tipo de pensión estás buscando?</h2>

          <p>
            Selecciona la institución o programa que deseas conocer. Te
            mostraremos información para que puedas identificar sus
            características y encontrar el tema que necesitas consultar.
          </p>
        </div>

        <div className="pensiones-grid">
          {opcionesPension.map((opcion) => (
            <article
              className={`pension-card pension-card-${opcion.clase}`}
              key={opcion.id}
            >
              <div className="pension-card-imagen">
                <img src={opcion.imagen} alt={opcion.alt} />
                <span className="pension-card-numero">
                  {opcion.numero}
                </span>
              </div>

              <div className="pension-card-contenido">
                <span className="pension-card-subtitulo">
                  {opcion.subtitulo}
                </span>

                <h3>{opcion.nombre}</h3>

                <p>{opcion.descripcion}</p>

                <a href={`#${opcion.id}`} className="pension-card-enlace">
                  Conocer esta opción
                  <ArrowRight size={19} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================
          03. DIFERENCIAS ENTRE OPCIONES
      ====================================== */}
      <section className="diferencias-pension seccion-pensiones">
        <div className="diferencias-encabezado">
          <div>
            <span className="seccion-etiqueta">
              CONOCE LO QUE LAS DISTINGUE
            </span>

            <h2>
              Tres opciones,
              <br />
              <span>diferentes características.</span>
            </h2>
          </div>

          <p>
            Aunque todas se relacionan con la protección económica, no
            funcionan de la misma manera. Conocer a qué institución pertenece
            cada opción es el primer paso para consultar información adecuada.
          </p>
        </div>

        <div className="diferencias-lista">
          <article className="diferencia-item" id="imss">
            <div className="diferencia-numero">01</div>

            <div className="diferencia-logo">
              <img
                src="/images/imss.jpg"
                alt="Identidad visual del IMSS"
              />
            </div>

            <div className="diferencia-contenido">
              <span>SEGURIDAD SOCIAL</span>
              <h3>IMSS</h3>
              <p>
                El Instituto Mexicano del Seguro Social contempla distintas
                pensiones relacionadas con la vida laboral y la seguridad
                social de las personas aseguradas y sus beneficiarios.
              </p>
              <small>
                Aquí podrás profundizar en sus modalidades, requisitos y
                trámites.
              </small>
            </div>

            <a
              href="https://www.imss.gob.mx/pensiones/"
              target="_blank"
              rel="noreferrer"
              className="diferencia-enlace"
              aria-label="Consultar información oficial de pensiones del IMSS"
            >
              <ArrowRight size={22} />
            </a>
          </article>

          <article className="diferencia-item" id="issste">
            <div className="diferencia-numero">02</div>

            <div className="diferencia-logo">
              <img
                src="/images/issste.jpg"
                alt="Identidad visual del ISSSTE"
              />
            </div>

            <div className="diferencia-contenido">
              <span>SERVICIO PÚBLICO</span>
              <h3>ISSSTE</h3>
              <p>
                El Instituto de Seguridad y Servicios Sociales de los
                Trabajadores del Estado atiende las prestaciones de seguridad
                social de las personas trabajadoras al servicio del Estado,
                conforme al régimen que les corresponda.
              </p>
              <small>
                Consulta las características de sus regímenes y las opciones
                disponibles.
              </small>
            </div>

            <a
              href="https://www.gob.mx/issste"
              target="_blank"
              rel="noreferrer"
              className="diferencia-enlace"
              aria-label="Consultar información oficial del ISSSTE"
            >
              <ArrowRight size={22} />
            </a>
          </article>

          <article className="diferencia-item" id="bienestar">
            <div className="diferencia-numero">03</div>

            <div className="diferencia-logo">
              <img
                src="/images/bienestar.jpg"
                alt="Identidad visual de Pensión Bienestar"
              />
            </div>

            <div className="diferencia-contenido">
              <span>PROGRAMA SOCIAL</span>
              <h3>Pensión Bienestar</h3>
              <p>
                La Pensión para el Bienestar de las Personas Adultas Mayores
                es un programa social que otorga un apoyo económico a las
                personas que cumplen con las condiciones establecidas.
              </p>
              <small>
                Conoce su propósito, requisitos y canales oficiales de registro.
              </small>
            </div>

            <a
              href="https://www.programasparaelbienestar.gob.mx/programas/adultos-mayores/pension-para-personas-adultas-mayores/"
              target="_blank"
              rel="noreferrer"
              className="diferencia-enlace"
              aria-label="Consultar información oficial de la Pensión Bienestar"
            >
              <ArrowRight size={22} />
            </a>
          </article>
        </div>

        <p className="diferencias-nota">
          <ShieldCheck size={18} />
          Las condiciones y procedimientos pueden cambiar. Consulta siempre
          la información oficial de cada institución.
        </p>
      </section>

      {/* =====================================
          04. CONCEPTOS IMPORTANTES
      ====================================== */}
      <section className="conceptos-pension seccion-pensiones">
        <div className="conceptos-encabezado">
          <div>
            <span className="seccion-etiqueta">
              APRENDE A TU PROPIO RITMO
            </span>

            <h2>
              Hay palabras que
              <br />
              vale la pena <span>conocer.</span>
            </h2>
          </div>

          <p>
            En el mundo de las pensiones encontrarás términos que pueden
            parecer complicados. Comprenderlos te ayudará a interpretar mejor
            tu información y las opciones que tienes.
          </p>
        </div>

        <div className="conceptos-grid">
          {conceptos.map((concepto, index) => {
            const Icono = concepto.icono;

            return (
              <article
                className={`concepto-card ${concepto.clase}`}
                key={concepto.titulo}
              >
                <div className="concepto-card-superior">
                  <span>CONCEPTO 0{index + 1}</span>
                  <Icono size={31} strokeWidth={1.7} />
                </div>

                <h3>{concepto.titulo}</h3>

                <p>{concepto.descripcion}</p>

                <div className="concepto-card-pie">
                  <BookOpen size={18} />
                  <span>CONCEPTO IMPORTANTE</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================
          05. ANTES DE TOMAR UNA DECISIÓN
      ====================================== */}
      <section className="preparacion-pension seccion-pensiones">
        <div className="preparacion-encabezado">
          <span className="seccion-etiqueta">
            UNA GUÍA PARA ORIENTARTE
          </span>

          <h2>Antes de tomar una decisión, infórmate.</h2>

          <p>
            No necesitas resolver todo de una vez. Puedes comenzar por
            identificar tu situación y reunir la información necesaria.
          </p>
        </div>

        <div className="preparacion-contenido">
          <div className="preparacion-lista">
            {pasos.map((paso) => {
              const Icono = paso.icono;

              return (
                <article className="preparacion-paso" key={paso.numero}>
                  <div className="preparacion-paso-numero">
                    {paso.numero}
                  </div>

                  <div className="preparacion-paso-icono">
                    <Icono size={26} strokeWidth={1.8} />
                  </div>

                  <div className="preparacion-paso-texto">
                    <h3>{paso.titulo}</h3>
                    <p>{paso.descripcion}</p>
                  </div>

                  <CheckCircle2
                    className="preparacion-check"
                    size={24}
                  />
                </article>
              );
            })}
          </div>

          <aside className="preparacion-panel">
            <div className="preparacion-panel-icono">
              <ClipboardCheck size={39} strokeWidth={1.5} />
            </div>

            <span>RECUERDA</span>

            <h3>Tu información es el punto de partida.</h3>

            <p>
              Cada persona tiene una trayectoria diferente. Por eso es
              importante revisar tu caso antes de asumir que una opción es la
              adecuada para ti.
            </p>

            <div className="preparacion-panel-pie">
              <Landmark size={20} />
              <span>Consulta fuentes oficiales.</span>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Pensiones;
