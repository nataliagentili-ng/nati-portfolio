import React from "react";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="hero-tag">
          ✦ DESARROLLO WEB CREATIVO
        </span>
        <h1>Diseño y desarrollo <span>experiencias digitales</span>, combinando creatividad, funcionalidad y tecnología.
        </h1>
        <p>
          ¡Hola! Soy Nati. Me apasiona crear experiencias digitales que combinan diseño, creatividad y tecnología.
          Desarrollo sitios web funcionales y atractivos, pensados para conectar con las personas.

        </p>
        <div className="hero-buttons">
          <a href="#contacto" className="btn-primary">
            Trabajemos juntos ↗
          </a>
          <a href="#proyectos" className="btn-secondary">
            Ver mis proyectos
          </a>
          <a href="https://github.com/nataliagentili-ng"
            target="_blank" rel="noreferrer">
            <img className="hero-link-icon" src="fotos/github (2).png" alt="GitHub"></img>
          </a>
          <a href="https://www.behance.net/nataliagentili"
            target="_blank" rel="noreferrer">
            <img className="hero-link-icon" src="fotos/behance.png" alt="GitHub"></img>
          </a>
          <a href="https://www.linkedin.com/in/nataliagentili"
            target="_blank" rel="noreferrer">
            <img className="hero-link-icon" src="fotos/linkedin.png" alt="GitHub"></img>
          </a>
        </div>
        <div className="hero-tech">
          <span><img className="tech-icon" src="fotos/html.png" alt="HTML"></img></span>
          <span><img className="tech-icon" src="fotos/css_919826.png" alt="CSS"></img></span>
          <span><img className="tech-icon" src="fotos/js(1).png" alt="JavaScript"></img></span>
          <span><img className="tech-icon" src="fotos/react(1).png" alt="React"></img></span>
          <span><img className="tech-icon" src="fotos/bootstrap.png" alt="Bootstrap"></img></span>
          <span><img className="tech-icon" src="fotos/figma(1).png" alt="Figma"></img> </span>
        </div>

      </div>

      <div className="hero-image">
        <div className="image-decoration">
          <span>✳</span>
          <span>✦</span>
        </div>

        <div className="image-placeholder">
          <span> <img className="img" src="/fotos/HERO.png" alt="fotos de trabajos realizados"></img></span>
        </div>
      </div>

    </section>
  );
}

export default Hero;