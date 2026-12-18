import React, { useState, useEffect } from "react";
function Areas() {
  const [areas, setAreas] = useState([]);
 useEffect(() => {//gestiona efectos secundarios como pedir datos externos
        fetch("/data/areas.json") //se usa para hacer una petición: pedimos datos a un archivo json
            .then((res) => res.json())//obtiene el json en javascript
            .then((data) =>           
                setAreas(data))      //guarda la info en equipo, lo actualiza
            .catch((err) => console.error('Error al cargar el proyecto:', err));//para el caso de errores
    }, []);
  return (
    <section className="areas" id="servicios">

      <div className="section-heading">
        <span>LO QUE HAGO</span>
        <h2>Diseño y desarrollo <span>digital.</span></h2>
        <p className="">
          Dos disciplinas, un mismo objetivo:
          crear experiencias digitales que marquen la diferencia.
        </p>
      </div>

      <div className="areas-container">
        {areas.map((area) => (
          <article className={`area-card ${area.clase}`} key={area.id}>
            <span className="area-icon">
              {area.icono}
            </span>
            <h3>{area.titulo}</h3>
            <p>{area.descripcion}</p>
            <div className="area-tags">
              {area.tecnologias.map((tec) => (
                <span key={tec}>{tec}</span>
              ))}
            </div>
            <a href={area.enlace}> Explorar proyectos ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Areas;
