
import { Routes, Route } from "react-router-dom";

// COMPONENTES
import Header from "./components/Header";
import Footer from "./components/Footer";

// PÁGINAS
import Inicio from "./pages/Inicio";
import Pensiones from "./pages/Pensiones";
import Requisitos from "./pages/Requisitos";
import PreguntasFrecuentes from "./pages/PreguntasFrecuentes";
import TerminosCondiciones from "./pages/TerminosCondiciones";
import AvisoPrivacidad from "./pages/AvisoPrivacidad";
import PaginaTemporal from "./pages/PaginaTemporal";

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          {/* INICIO */}
          <Route
            path="/"
            element={<Inicio />}
          />

          {/* TIPOS DE PENSIÓN */}
          <Route
            path="/pensiones"
            element={<Pensiones />}
          />

          {/* REQUISITOS */}
          <Route
            path="/requisitos"
            element={<Requisitos />}
          />

          {/* GUÍA DE TRÁMITES */}
          <Route
            path="/tramites"
            element={
              <PaginaTemporal
                titulo="Guía de trámites"
                descripcion="Aprende cómo realizar tus trámites."
              />
            }
          />

          {/* PREGUNTAS FRECUENTES */}
          <Route
            path="/preguntas"
            element={<PreguntasFrecuentes />}
          />

          {/* GLOSARIO */}
          <Route
            path="/glosario"
            element={
              <PaginaTemporal
                titulo="Glosario"
                descripcion="Conoce los términos relacionados con las pensiones."
              />
            }
          />

          {/* CONTACTO */}
          <Route
            path="/contacto"
            element={
              <PaginaTemporal
                titulo="Contacto"
                descripcion="Estamos aquí para orientarte."
              />
            }
          />

          {/* TÉRMINOS Y CONDICIONES */}
          <Route
            path="/terminos"
            element={<TerminosCondiciones />}
          />

          {/* AVISO DE PRIVACIDAD */}
          <Route
            path="/aviso-privacidad"
            element={<AvisoPrivacidad />}
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
