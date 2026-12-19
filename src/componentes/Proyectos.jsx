import React from "react";
import {useState,useEffect} from "react";

function Proyectos() {
  const [proyectos, setProyectos] = useState([]);
    useEffect(() => {//gestiona efectos secundarios como pedir datos externos
        fetch("/data/proyectos.json") //se usa para hacer una petición: pedimos datos a un archivo json
            .then((res) => res.json())//obtiene el json en javascript
            .then((data) =>           
                setProyectos(data))      //guarda la info en equipo, lo actualiza
            .catch((err) => console.error('Error al cargar el proyecto:', err));//para el caso de errores
    }, []);
  
  return (
    <section className="proyectos" id="proyectos">

      <div className="section-heading">
        <span>MI TRABAJO</span>

        <h2>Algunos proyectos <span>destacados.</span></h2>

        <p>
          Una selección de trabajos donde combino
          creatividad, diseño y tecnología.
        </p>
      </div>

      <div className="proyectos-container">

        {proyectos.map((proyecto) => (

          <article className="proyecto-card" key={proyecto.id} >
            <div className="proyecto-imagen">
              <img src={proyecto.imagen} alt={`Presentación de ${proyecto.nombre}`} />
              <span className={`proyecto-tipo ${proyecto.tipo}`}>{proyecto.categoria}</span>
            </div>
            <div className="proyecto-info">
              <h3>{proyecto.nombre}</h3>
              <p>{proyecto.descripcion}</p>
              <div className="proyecto-tags">
                {proyecto.tecnologias.map((tec) => (
                  <span key={tec}>{tec}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="proyectos-link">
        <div className="proyectos-link-text">
          <p>¿Querés conocer todos mis trabajos?</p>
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
        <a href="#areas">
          Explorar mis áreas de trabajo ↗
        </a>
      </div>

    </section>
  );
}

export default Proyectos;
