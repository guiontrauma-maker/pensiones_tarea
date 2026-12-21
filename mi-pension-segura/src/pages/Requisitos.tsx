
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  FileText,
  Info,
  ShieldCheck,
} from "lucide-react";

import "./Requisitos.css";

type RequisitoItemProps = {
  children: ReactNode;
};

function RequisitoItem({ children }: RequisitoItemProps) {
  return (
    <li className="requisito-item">
      <span className="requisito-check">
        <Check size={19} strokeWidth={2.5} />
      </span>
      <span>{children}</span>
    </li>
  );
}

function Requisitos() {
  return (
    <div className="requisitos-page">
      <div className="requisitos-contenedor">

        {/* ENCABEZADO */}
        <header className="requisitos-intro">
          <div className="requisitos-intro-texto">
            <span className="requisitos-etiqueta">
              INFORMACIÓN PARA TU RETIRO
            </span>

            <h1>Requisitos para pensionarte</h1>

            <p>
              Conoce las condiciones que debes cumplir para solicitar una
              pensión. Los requisitos cambian según la institución, la fecha
              en que comenzaste a cotizar y el régimen que te corresponde.
            </p>
          </div>

          <div className="requisitos-intro-nota">
            <Info size={25} />
            <p>
              Antes de iniciar tu trámite, identifica tu régimen y revisa
              que tus semanas o años de cotización estén correctamente
              registrados.
            </p>
          </div>
        </header>

        {/* NAVEGACIÓN */}
        <nav className="requisitos-navegacion" aria-label="Apartados de requisitos">
          <a href="#imss">IMSS</a>
          <a href="#issste">ISSSTE</a>
          <a href="#bienestar">Pensión Bienestar</a>
        </nav>

        {/* IMSS */}
        <section className="requisitos-seccion" id="imss">
          <div className="requisitos-seccion-encabezado">
            <div>
              <span className="requisitos-kicker">INSTITUTO MEXICANO DEL SEGURO SOCIAL</span>
              <h2>Pensión por parte del IMSS</h2>
              <p>
                El régimen que te corresponde depende de cuándo comenzaste
                a cotizar ante el Instituto. Por eso es importante distinguir
                entre la Ley 1973 y la Ley 1997.
              </p>
            </div>

            <div className="requisitos-sello verde">
              <ShieldCheck size={30} />
              <span>Régimen de pensión</span>
            </div>
          </div>

          <div className="requisitos-imss-grid">

            {/* LEY 73 */}
            <article className="requisito-regimen requisito-regimen-verde" id="ley-73">
              <div className="regimen-cabecera">
                <div>
                  <span className="regimen-etiqueta">IMSS</span>
                  <h3>Ley 1973</h3>
                </div>
                <span className="regimen-fecha">Antes del 1 de julio de 1997</span>
              </div>

              <p className="regimen-descripcion">
                Este régimen puede corresponderte si comenzaste a cotizar
                ante el IMSS antes del 1 de julio de 1997 y cumples con
                las condiciones establecidas.
              </p>

              <div className="regimen-datos">
                <div className="regimen-dato">
                  <span>Edad para cesantía</span>
                  <strong>60 años</strong>
                </div>
                <div className="regimen-dato">
                  <span>Edad para vejez</span>
                  <strong>65 años</strong>
                </div>
                <div className="regimen-dato">
                  <span>Semanas mínimas</span>
                  <strong>500</strong>
                </div>
              </div>

              <h4>¿Qué necesitas cumplir?</h4>

              <ul className="requisitos-lista">
                <RequisitoItem>
                  Haber comenzado a cotizar antes del 1 de julio de 1997.
                </RequisitoItem>
                <RequisitoItem>
                  Tener al menos 60 años para solicitar pensión por cesantía
                  o 65 años para pensión por vejez.
                </RequisitoItem>
                <RequisitoItem>
                  Contar con un mínimo de 500 semanas reconocidas por el IMSS.
                </RequisitoItem>
                <RequisitoItem>
                  Haber causado baja del régimen obligatorio del Seguro Social.
                </RequisitoItem>
                <RequisitoItem>
                  Encontrarte dentro del periodo de conservación de derechos.
                </RequisitoItem>
              </ul>

              <div className="regimen-aclaracion">
                <Info size={20} />
                <p>
                  Si comenzaste a cotizar antes de esta fecha, podrías tener
                  derecho a elegir entre la Ley 1973 y la Ley 1997, siempre
                  que cumplas las condiciones correspondientes.
                </p>
              </div>
            </article>

            {/* LEY 97 */}
            <article className="requisito-regimen requisito-regimen-rojo" id="ley-97">
              <div className="regimen-cabecera">
                <div>
                  <span className="regimen-etiqueta">IMSS</span>
                  <h3>Ley 1997</h3>
                </div>
                <span className="regimen-fecha">A partir del 1 de julio de 1997</span>
              </div>

              <p className="regimen-descripcion">
                Este régimen aplica a quienes comenzaron a cotizar ante
                el IMSS a partir del 1 de julio de 1997. La pensión se
                relaciona con los recursos acumulados en la cuenta individual.
              </p>

              <div className="regimen-datos">
                <div className="regimen-dato">
                  <span>Edad para cesantía</span>
                  <strong>60 años</strong>
                </div>
                <div className="regimen-dato">
                  <span>Edad para vejez</span>
                  <strong>65 años</strong>
                </div>
                <div className="regimen-dato">
                  <span>Semanas en 2026</span>
                  <strong>875</strong>
                </div>
              </div>

              <h4>¿Qué necesitas cumplir?</h4>

              <ul className="requisitos-lista">
                <RequisitoItem>
                  Haber comenzado a cotizar a partir del 1 de julio de 1997.
                </RequisitoItem>
                <RequisitoItem>
                  Tener al menos 60 años para solicitar pensión por cesantía
                  o 65 años para pensión por vejez.
                </RequisitoItem>
                <RequisitoItem>
                  Contar con al menos 875 semanas cotizadas durante 2026.
                </RequisitoItem>
                <RequisitoItem>
                  Haber causado baja del régimen obligatorio del Seguro Social.
                </RequisitoItem>
                <RequisitoItem>
                  Cumplir las condiciones aplicables a tu cuenta individual.
                </RequisitoItem>
              </ul>

              <div className="regimen-aclaracion">
                <Info size={20} />
                <p>
                  Las semanas requeridas aumentan gradualmente cada año.
                  En 2031 llegarán a 1,000. Si no reúnes las semanas necesarias,
                  existen alternativas que puedes revisar directamente con el IMSS.
                </p>
              </div>
            </article>
          </div>

          <div className="requisitos-documentos">
            <div className="documentos-icono">
              <FileText size={27} />
            </div>
            <div className="documentos-texto">
              <h3>Documentos para iniciar tu trámite ante el IMSS</h3>
              <p>
                Generalmente se solicita identificación oficial, documento
                que contenga tu Número de Seguridad Social, CURP, comprobante
                de domicilio y datos bancarios con cuenta CLABE, entre otros.
                La documentación exacta depende del trámite y de tu situación.
              </p>
              <a
                href="https://www.imss.gob.mx/tramites/imss01002"
                target="_blank"
                rel="noreferrer"
              >
                Consultar requisitos oficiales del IMSS
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* ISSSTE */}
        <section className="requisitos-seccion requisitos-issste" id="issste">
          <div className="requisitos-seccion-encabezado">
            <div>
              <span className="requisitos-kicker">INSTITUTO DE SEGURIDAD Y SERVICIOS SOCIALES DE LOS TRABAJADORES DEL ESTADO</span>
              <h2>Pensión por parte del ISSSTE</h2>
              <p>
                Para conocer tus requisitos es necesario identificar el
                régimen pensionario bajo el que te encuentras: Décimo
                Transitorio o Cuenta Individual.
              </p>
            </div>

            <div className="requisitos-sello rojo">
              <ShieldCheck size={30} />
              <span>Régimen de pensión</span>
            </div>
          </div>

          <div className="issste-bloques">

            <article className="issste-bloque issste-bloque-verde">
              <div className="issste-bloque-titulo">
                <span className="regimen-etiqueta">RÉGIMEN ANTERIOR</span>
                <h3>Décimo Transitorio</h3>
                <p>
                  Corresponde, en términos generales, a quienes ya cotizaban
                  al ISSSTE antes del 1 de abril de 2007 y permanecieron
                  en este régimen o no eligieron el sistema de cuentas individuales.
                </p>
              </div>

              <div className="issste-bloque-contenido">
                <h4>Para la jubilación</h4>
                <div className="issste-requisitos-destacados">
                  <div>
                    <strong>28 años</strong>
                    <span>de servicio para mujeres</span>
                  </div>
                  <div>
                    <strong>30 años</strong>
                    <span>de servicio para hombres</span>
                  </div>
                </div>

                <p className="issste-nota">
                  Durante 2025, 2026 y 2027, la edad mínima es de 56 años
                  para mujeres y 58 años para hombres. La edad depende del
                  año en que se solicite la pensión y de las condiciones
                  aplicables al régimen.
                </p>

                <a
                  href="https://www.gob.mx/issste/prensa/publica-issste-en-el-dof-acuerdo-para-la-reduccion-gradual-de-la-edad-minima-de-jubilacion"
                  target="_blank"
                  rel="noreferrer"
                  className="requisitos-enlace"
                >
                  Consultar información oficial
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </article>

            <article className="issste-bloque issste-bloque-rojo">
              <div className="issste-bloque-titulo">
                <span className="regimen-etiqueta">LEY DEL ISSSTE 2007</span>
                <h3>Cuenta Individual</h3>
                <p>
                  Aplica a quienes comenzaron a cotizar a partir del 1 de
                  abril de 2007 o eligieron este régimen cuando ya cotizaban
                  anteriormente.
                </p>
              </div>

              <div className="issste-bloque-contenido">
                <h4>Requisitos generales</h4>
                <div className="issste-requisitos-destacados">
                  <div>
                    <strong>60 años</strong>
                    <span>para cesantía en edad avanzada</span>
                  </div>
                  <div>
                    <strong>65 años</strong>
                    <span>para pensión por vejez</span>
                  </div>
                </div>

                <ul className="requisitos-lista">
                  <RequisitoItem>
                    Contar con un mínimo de 25 años de cotización reconocidos
                    por el ISSSTE.
                  </RequisitoItem>
                  <RequisitoItem>
                    Para cesantía, encontrarte sin relación laboral al cumplir
                    la edad requerida.
                  </RequisitoItem>
                  <RequisitoItem>
                    Tener una cuenta individual donde se encuentren
                    acumulados tus recursos para el retiro.
                  </RequisitoItem>
                </ul>

                <a
                  href="https://www.gob.mx/pensionissste/es/articulos/cotizas-para-el-issste"
                  target="_blank"
                  rel="noreferrer"
                  className="requisitos-enlace"
                >
                  Consultar información de PENSIONISSSTE
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          </div>

          <div className="requisitos-aviso">
            <Info size={22} />
            <p>
              Los requisitos del ISSSTE pueden variar según la modalidad
              de pensión, los años reconocidos y el régimen elegido.
              Antes de iniciar el trámite, confirma tu régimen pensionario
              y solicita tu historial de cotización.
            </p>
          </div>
        </section>

        {/* PENSIÓN BIENESTAR */}
        <section className="requisitos-seccion requisitos-bienestar" id="bienestar">
          <div className="requisitos-seccion-encabezado">
            <div>
              <span className="requisitos-kicker">PROGRAMA DEL GOBIERNO DE MÉXICO</span>
              <h2>Pensión para el Bienestar de las Personas Adultas Mayores</h2>
              <p>
                Es un apoyo económico dirigido a personas adultas mayores
                que cumplen con las condiciones establecidas por el programa.
                No depende de haber cotizado ante el IMSS o el ISSSTE.
              </p>
            </div>

            <div className="requisitos-sello verde">
              <ShieldCheck size={30} />
              <span>Apoyo no contributivo</span>
            </div>
          </div>

          <div className="bienestar-contenido">
            <div className="bienestar-condiciones">
              <h3>¿Quién puede solicitarla?</h3>

              <ul className="requisitos-lista">
                <RequisitoItem>
                  Tener 65 años cumplidos o más.
                </RequisitoItem>
                <RequisitoItem>
                  Tener nacionalidad mexicana por nacimiento o naturalización.
                </RequisitoItem>
                <RequisitoItem>
                  Residir actualmente en la República Mexicana.
                </RequisitoItem>
              </ul>

              <div className="bienestar-nota">
                <Info size={21} />
                <p>
                  El registro se realiza durante los periodos de incorporación
                  anunciados por la Secretaría de Bienestar.
                </p>
              </div>
            </div>

            <div className="bienestar-documentos">
              <div className="bienestar-documentos-encabezado">
                <FileText size={27} />
                <div>
                  <h3>Documentos que debes preparar</h3>
                  <p>Presenta original y copia para cotejo.</p>
                </div>
              </div>

              <ul className="requisitos-lista">
                <RequisitoItem>Acta de nacimiento.</RequisitoItem>
                <RequisitoItem>
                  Identificación oficial vigente.
                </RequisitoItem>
                <RequisitoItem>CURP.</RequisitoItem>
                <RequisitoItem>
                  Comprobante de domicilio reciente, de máximo seis meses,
                  o constancia de residencia.
                </RequisitoItem>
                <RequisitoItem>
                  Teléfono de contacto.
                </RequisitoItem>
              </ul>

              <a
                href="https://www.gob.mx/bienestar/acciones-y-programas/pension-para-el-bienestar-de-las-personas-adultas-mayores-296817"
                target="_blank"
                rel="noreferrer"
                className="requisitos-enlace"
              >
                Consultar información oficial del programa
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* NOTA FINAL */}
        <section className="requisitos-final">
          <div className="requisitos-final-icono">
            <Info size={28} />
          </div>
          <div>
            <h2>Antes de comenzar tu trámite</h2>
            <p>
              Esta información es una guía general para orientarte. La
              resolución de una pensión depende de tu historial laboral,
              régimen, edad y documentos. Confirma siempre tu situación
              directamente con la institución correspondiente.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Requisitos;
