
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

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
import Contacto from "./pages/Contacto";

// REGRESAR AL INICIO DE CADA PÁGINA
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/pensiones" element={<Pensiones />} />
          <Route path="/requisitos" element={<Requisitos />} />
          <Route path="/preguntas" element={<PreguntasFrecuentes />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/terminos" element={<TerminosCondiciones />} />
          <Route path="/aviso-privacidad" element={<AvisoPrivacidad />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
