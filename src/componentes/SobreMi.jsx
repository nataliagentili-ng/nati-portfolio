import React from "react";

function SobreMi() {
    return (
        <section className="hero" id="sobre-mi">
            <div className="mi-content">
                <span className="hero-tag">
                    UN POCO SOBRE MÍ
                </span>
                <p>
                    Soy<strong> Nati</strong> y me considero una persona curiosa, creativa y con muchas ganas de aprender.
                    Me gusta explorar nuevas ideas, experimentar con herramientas y encontrar distintas formas de resolver problemas.
                </p>
                <p>
                    Mi interés por el mundo digital me llevó a descubrir el diseño UX/UI y el desarrollo web, dos disciplinas que
                    disfruto porque me permiten combinar creatividad, lógica y aprendizaje constante.
                </p>
                <p>Actualmente busco seguir creciendo, sumar experiencia y participar en proyectos que me permitan poner en práctica
                    mis conocimientos y desarrollar nuevas habilidades.
                </p>
            </div>
            <div className="image-cv">
                <span> <img className="imgCV" src="/fotos/cv.jpg" alt="foto de la diseñadora"></img></span>
            </div>
        </section>
    );
}
export default SobreMi;