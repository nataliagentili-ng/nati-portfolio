import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-contenido">
        <div className="footer-marca">
          <h2>Nati<span>.</span></h2>
          <p>
            Diseño y desarrollo web con creatividad e identidad propia.
          </p>
        </div>

        <nav className="footer-links">
          <a href="#inicio">Inicio</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>

      <div className="footer-copy">
        <p>© 2026 Nati. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}