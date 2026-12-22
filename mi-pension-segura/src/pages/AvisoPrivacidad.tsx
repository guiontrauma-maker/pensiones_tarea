import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  FileText,
  Eye,
  Database,
  Mail,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import "./AvisoPrivacidad.css";

function AvisoPrivacidad() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, []);

  return (
    <div className="aviso-page">

      <section className="aviso-hero">
        <div className="aviso-hero-contenido">
          <span className="aviso-etiqueta">
            <ShieldCheck size={19} />
            TU INFORMACIÓN ES IMPORTANTE
          </span>

          <h1>
            Aviso de <span>privacidad</span>
          </h1>

          <p>
            Queremos que conozcas cómo se utiliza la información que
            compartes con nosotros y qué medidas consideramos para
            proteger tu privacidad.
          </p>

          <div className="aviso-fecha">
            <FileText size={18} />
            Última actualización: 21 de diciembre de 2026
          </div>
        </div>

        <div className="aviso-hero-icono">
          <div className="aviso-icono-circulo">
            <LockKeyhole size={76} strokeWidth={1.5} />
          </div>
          <span>Tu privacidad merece respeto.</span>
        </div>
      </section>

      <section className="aviso-franja">
        <div>
          <ShieldCheck size={27} />
          <span>Información transparente</span>
        </div>

        <div>
          <LockKeyhole size={27} />
          <span>Uso responsable de tus datos</span>
        </div>

        <div>
          <UserRound size={27} />
          <span>Respeto a tu privacidad</span>
        </div>
      </section>

      <main className="aviso-contenido">

        <div className="aviso-introduccion">
          <span className="aviso-subtitulo">CONOCE TUS DERECHOS</span>

          <h2>
            Tu información personal debe ser tratada con cuidado.
          </h2>

          <p>
            En respaldo pleno consideramos importante que tengas
            claridad sobre la información que puedes compartir al
            solicitar orientación. Por eso, ponemos a tu disposición
            este aviso de privacidad.
          </p>
        </div>

        <div className="aviso-alerta">
          <AlertCircle size={27} />

          <div>
            <h3>Antes de compartir tus datos</h3>
            <p>
              Este sitio es un proyecto independiente de carácter
              informativo. No pertenece ni representa oficialmente
              al IMSS, ISSSTE o a alguna institución gubernamental.
              No compartas contraseñas, datos bancarios ni documentos
              personales a través de los formularios del sitio.
            </p>
          </div>
        </div>

      

        <section className="aviso-seccion" id="transferencia">
          <div className="aviso-seccion-icono">
            <Eye size={29} />
          </div>

          <div className="aviso-seccion-texto">
            <span className="aviso-numero">USO Y COMUNICACIÓN</span>
            <h2>¿Tu información será compartida?</h2>

            <p>
              La información que se reciba deberá utilizarse únicamente
              conforme a las finalidades informadas y a las condiciones
              reales de funcionamiento del proyecto.
            </p>

          
            <p>
              Cualquier comunicación de datos a terceros deberá
              realizarse conforme a la legislación aplicable y a las
              condiciones que correspondan.
            </p>
          </div>
        </section>

        <section className="aviso-seccion" id="seguridad">
          <div className="aviso-seccion-icono">
            <ShieldCheck size={29} />
          </div>

          <div className="aviso-seccion-texto">
            <span className="aviso-numero">PROTECCIÓN</span>
            <h2>¿Cómo se protege tu información?</h2>

            <p>
              La protección de los datos personales requiere medidas
              administrativas, técnicas y físicas adecuadas para
              prevenir el acceso, uso, modificación o divulgación
              no autorizados.
            </p>

            <p>
              Las medidas específicas deberán definirse de acuerdo
              con las herramientas que utilice el proyecto para
              recibir, consultar y conservar la información.
            </p>
          </div>
        </section>

        <section className="aviso-seccion" id="derechos">
          <div className="aviso-seccion-icono">
            <FileText size={29} />
          </div>

          <div className="aviso-seccion-texto">
            <span className="aviso-numero">TUS DERECHOS</span>
            <h2>Conoce tus derechos </h2>

            <p>
              Conforme a la legislación mexicana aplicable en materia
              de protección de datos personales, puedes ejercer los
              derechos que correspondan sobre tu información:
            </p>

            <div className="aviso-arco-grid">
              <div>
                <strong>A</strong>
                <h3>Acceso</h3>
                <p>Conocer qué datos personales se tienen sobre ti.</p>
              </div>

              <div>
                <strong>R</strong>
                <h3>Rectificación</h3>
                <p>Solicitar que se corrijan datos incorrectos o incompletos.</p>
              </div>

              <div>
                <strong>C</strong>
                <h3>Cancelación</h3>
                <p>Solicitar la eliminación de tus datos cuando proceda.</p>
              </div>

              <div>
                <strong>O</strong>
                <h3>Oposición</h3>
                <p>Oponerte al uso de tus datos en los casos previstos por la ley.</p>
              </div>
            </div>

            <p>
              También puedes solicitar información sobre el tratamiento
              de tus datos y conocer el procedimiento aplicable para
              ejercer tus derechos.
            </p>

        
          </div>
        </section>

        <section className="aviso-seccion" id="cookies">
          <div className="aviso-seccion-icono">
            <Database size={29} />
          </div>

          <div className="aviso-seccion-texto">
            <span className="aviso-numero">TECNOLOGÍA</span>
            <h2>Cookies y tecnologías similares</h2>

            <p>
              Las cookies son pequeños archivos que algunos sitios
              web pueden utilizar para recordar preferencias o
              recopilar información sobre la navegación.
            </p>

            <p>
              El uso de cookies, herramientas de medición o tecnologías
              similares en respaldo pleno deberá identificarse
              conforme a las herramientas que realmente se incorporen
              al sitio.
            </p>
          </div>
        </section>

        <section className="aviso-seccion" id="actualizaciones">
          <div className="aviso-seccion-icono">
            <FileText size={29} />
          </div>

          <div className="aviso-seccion-texto">
            <span className="aviso-numero">ACTUALIZACIONES</span>
            <h2>Modificaciones a este aviso</h2>

            <p>
              Este aviso podrá actualizarse cuando existan cambios
              en el funcionamiento del proyecto, en los datos
              solicitados o en las finalidades de su tratamiento.
            </p>

            <p>
              La versión vigente deberá permanecer disponible en
              esta página para que puedas consultarla.
            </p>
          </div>
        </section>

        <section className="aviso-cierre">
          <div className="aviso-cierre-icono">
            <ShieldCheck size={45} />
          </div>

          <div>
            <span>RESPALDO PLENO</span>

            <h2>
              Tu tranquilidad también comienza con la protección
              de tu información.
            </h2>

            <p>
              Queremos que puedas consultar y solicitar orientación
              con claridad, confianza y respeto.
            </p>

            <Link to="/contacto" className="aviso-boton">
              Ir a contacto
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        <div className="aviso-enlaces">
          <Link to="/terminos">
            Consultar términos y condiciones
          </Link>

          <Link to="/">
            Volver al inicio
          </Link>
        </div>

      </main>
    </div>
  );
}

export default AvisoPrivacidad;
