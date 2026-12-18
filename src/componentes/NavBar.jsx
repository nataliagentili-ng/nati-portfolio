import React from "react";
function NavBar() {
  return (
    <nav className="navbar">
      <img className="img1" src="/fotos/nati2.png" alt="logo de la empresa"></img>
      

      <div className="nav-links">
        <a href="#inicio">Inicio</a>
        <a href="#servicios">Servicios</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#sobre-mi">Sobre mí</a>
      </div>

      <a href="#contacto" className="nav-button">
        Contactarme ↗
      </a>
    </nav>
  );
}

export default NavBar;