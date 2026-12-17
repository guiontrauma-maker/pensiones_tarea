import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import PaginaTemporal from "./pages/PaginaTemporal";

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />

          <Route path="/pensiones" element={
            <PaginaTemporal titulo="Tipos de pensión" descripcion="Conoce tus opciones de pensión." />
          } />

          <Route path="/requisitos" element={
            <PaginaTemporal titulo="Requisitos" descripcion="Conoce los requisitos para pensionarte." />
          } />

          <Route path="/tramites" element={
            <PaginaTemporal titulo="Guía de trámites" descripcion="Aprende cómo realizar tus trámites." />
          } />

          <Route path="/preguntas" element={
            <PaginaTemporal titulo="Preguntas frecuentes" descripcion="Resolvemos tus dudas." />
          } />

          <Route path="/glosario" element={
            <PaginaTemporal titulo="Glosario" descripcion="Conoce los términos de pensiones." />
          } />

          <Route path="/contacto" element={
            <PaginaTemporal titulo="Contacto" descripcion="Estamos aquí para orientarte." />
          } />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
