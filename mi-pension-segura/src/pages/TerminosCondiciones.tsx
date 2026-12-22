
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  Info,
  UserCheck,
  LockKeyhole,
  Scale,
  ArrowRight,
  CircleAlert
} from "lucide-react";

import "./TerminosCondiciones.css";

const secciones = [
  {
    id: "aceptacion",
    titulo: "Aceptación de los términos",
    icono: UserCheck,
    contenido: (
      <>
        <p>
          Al ingresar y utilizar el sitio web Respaldo pleno, aceptas las
          condiciones descritas en esta página. Si no estás de acuerdo con
          alguna de ellas, te recomendamos no utilizar los servicios
          informativos del sitio.
        </p>
        <p>
          Estos términos tienen como finalidad establecer las condiciones
          generales para consultar y utilizar la información disponible.
        </p>
      </>
    )
  },
  {
    id: "naturaleza",
    titulo: "Naturaleza de nuestro proyecto",
    icono: Info,
    contenido: (
      <>
        <p>
         Resplado Pleno es un proyecto informativo independiente que busca
          facilitar la comprensión de los temas relacionados con las pensiones
          y acercar a las personas a opciones de orientación.
        </p>
        <p>
          No somos una dependencia gubernamental ni representamos oficialmente
          al Instituto Mexicano del Seguro Social (IMSS), al Instituto de
          Seguridad y Servicios Sociales de los Trabajadores del Estado
          (ISSSTE) ni a otra institución pública o privada.
        </p>
      </>
    )
  },
  {
    id: "informacion",
    titulo: "Uso de la información",
    icono: FileText,
    contenido: (
      <>
        <p>
          Los contenidos del sitio tienen una finalidad informativa y
          orientativa. Se presentan de manera sencilla para ayudar a los
          visitantes a comprender conceptos, requisitos y aspectos generales
          relacionados con las pensiones.
        </p>
        <p>
          La información publicada no debe considerarse una resolución oficial,
          dictamen, asesoría jurídica ni garantía de que una persona cumple
          los requisitos para obtener una pensión.
        </p>
        <p>
          Los requisitos y procedimientos pueden cambiar. Por ello, es
          responsabilidad del visitante confirmar la información vigente
          directamente con la institución correspondiente antes de realizar
          cualquier trámite o tomar una decisión.
        </p>
      </>
    )
  },
  {
    id: "asesoria",
    titulo: "Alcances de la orientación",
    icono: ShieldCheck,
    contenido: (
      <>
        <p>
          El propósito de la orientación es escuchar las dudas del visitante,
          explicar información general y facilitar la comprensión de las
          alternativas que podrían existir de acuerdo con su situación.
        </p>
        <p>
          La orientación no sustituye la atención de las instituciones
          responsables ni garantiza la autorización de una pensión, el
          reconocimiento de semanas cotizadas o un monto específico de
          prestación.
        </p>
        <p>
          Cada caso depende de sus circunstancias particulares y de la
          evaluación que realice la institución competente.
        </p>
      </>
    )
  },
  {
    id: "responsabilidades",
    titulo: "Responsabilidades del visitante",
    icono: UserCheck,
    contenido: (
      <>
        <p>
          Al utilizar este sitio, el visitante se compromete a:
        </p>
        <ul>
          <li>Proporcionar información veraz cuando solicite orientación.</li>
          <li>Utilizar el contenido con fines personales e informativos.</li>
          <li>No utilizar el sitio para actividades ilegales o engañosas.</li>
          <li>Verificar los requisitos y procedimientos ante las instituciones oficiales.</li>
          <li>No compartir contraseñas, datos bancarios ni información confidencial innecesaria.</li>
        </ul>
      </>
    )
  },
  {
    id: "datos",
    titulo: "Información y datos personales",
    icono: LockKeyhole,
    contenido: (
      <>
        <p>
          Si decides compartir información mediante los medios de contacto
          disponibles, procura proporcionar únicamente los datos necesarios
          para que puedan atender tu solicitud.
        </p>
        <p>
          No envíes contraseñas, números de tarjetas, claves de acceso ni
          documentos sensibles por medios que no hayas verificado.
        </p>
        <p>
          El tratamiento de los datos personales, cuando corresponda, deberá
          explicarse en el aviso de privacidad aplicable. Estos términos no
          sustituyen dicho aviso.
        </p>
      </>
    )
  },
  {
    id: "propiedad",
    titulo: "Contenido y propiedad intelectual",
    icono: FileText,
    contenido: (
      <>
        <p>
          Los textos, elementos gráficos, estructura y demás materiales
            de Respaldo Pleno forman parte del contenido del
          proyecto, salvo aquellos que pertenezcan a terceros.
        </p>
        <p>
          No está permitido copiar, distribuir o utilizar los materiales
          originales con fines comerciales sin autorización. La información
          puede consultarse para uso personal y de carácter informativo.
        </p>
      </>
    )
  },
  {
    id: "enlaces",
    titulo: "Enlaces a sitios externos",
    icono: ArrowRight,
    contenido: (
      <>
        <p>
          El sitio puede incluir referencias o enlaces a páginas de otras
          instituciones para facilitar la consulta de información.
        </p>
        <p>
         Respaldo Pleno no controla el contenido, disponibilidad ni las
          políticas de esos sitios externos. Te recomendamos revisar sus
          condiciones y confirmar que se trate de páginas oficiales antes de
          compartir información o realizar trámites.
        </p>
      </>
    )
  },
  {
    id: "cambios",
    titulo: "Modificaciones de estos términos",
    icono: Scale,
    contenido: (
      <>
        <p>
          Estos términos pueden actualizarse cuando sea necesario para
          mantener la información clara y describir adecuadamente el
          funcionamiento del proyecto.
        </p>
        <p>
          Las modificaciones se publicarán en esta misma página. Te
          recomendamos consultarla periódicamente.
        </p>
      </>
    )
  }
];

function TerminosCondiciones() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, []);

  return (
    <div className="terminos-page">

      {/* ENCABEZADO */}
      <section className="terminos-encabezado">
        <div className="terminos-encabezado-texto">
          <span className="terminos-etiqueta">
            <Scale size={19} />
            INFORMACIÓN IMPORTANTE
          </span>

          <h1>
            Términos y
            <span> condiciones</span>
          </h1>

          <p>
            Queremos que conozcas las condiciones de uso de nuestro sitio,
            los alcances de la información que compartimos y las
            responsabilidades al utilizar nuestros contenidos.
          </p>

          <div className="terminos-fecha">
            <FileText size={19} />
            <span>Última actualización: 21 de diciembre de 2026</span>
          </div>
        </div>

        <div className="terminos-encabezado-icono">
          <div className="terminos-icono-circulo">
            <FileText size={105} strokeWidth={1.3} />
            <ShieldCheck size={55} />
          </div>
          <span>Claridad y transparencia en cada paso.</span>
        </div>
      </section>

      {/* AVISO DESTACADO */}
      <section className="terminos-aviso">
        <CircleAlert size={34} />
        <div>
          <strong>Antes de continuar</strong>
          <p>
           Respaldo Plenoa es un proyecto informativo independiente.
            El contenido de este sitio no sustituye la información ni los
            procedimientos oficiales de las instituciones correspondientes.
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <section className="terminos-contenido">
        <aside className="terminos-indice">
          <div className="terminos-indice-titulo">
            <FileText size={22} />
            <h2>Contenido</h2>
          </div>

          <p>Consulta cada apartado de nuestros términos.</p>

          <nav>
            {secciones.map((seccion) => (
              <a key={seccion.id} href={`#${seccion.id}`}>
                {seccion.titulo}
                <ArrowRight size={17} />
              </a>
            ))}
          </nav>
        </aside>

        <div className="terminos-articulos">
          {secciones.map((seccion) => {
            const Icono = seccion.icono;

            return (
              <article
                className="terminos-articulo"
                id={seccion.id}
                key={seccion.id}
              >
                <div className="terminos-articulo-icono">
                  <Icono size={27} />
                </div>

                <div className="terminos-articulo-texto">
                  <h2>{seccion.titulo}</h2>
                  {seccion.contenido}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CIERRE */}
      <section className="terminos-cierre">
        <div>
          <span>¿TIENES ALGUNA DUDA?</span>
          <h2>Estamos aquí para orientarte.</h2>
          <p>
            Si necesitas conocer más sobre nuestro proyecto o tienes alguna
            pregunta, puedes comunicarte con nosotros.
          </p>
        </div>

        <Link to="/contacto" className="terminos-boton">
          Ir a contacto
          <ArrowRight size={20} />
        </Link>
      </section>

    </div>
  );
}

export default TerminosCondiciones;
