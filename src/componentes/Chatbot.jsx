
import React, { useState, useRef, useEffect } from "react";


function Chatbot() {
  const [etapa, setEtapa] = useState("inicio");
  const [respuesta, setRespuesta] = useState("");
  const [mensajes, setMensajes] = useState([
    {
      tipo: "bot",
      texto: "¡Hola! 👋 Soy el asistente de Nati. ¿En qué puedo ayudarte?"
    }
  ]);
  const [datos, setDatos] = useState({
    consulta: "",
    nombre: "",
    email: "",
    proyecto: ""
  });
  const [enviando, setEnviando] = useState(false);
  const mensajesEndRef = useRef(null);
  useEffect(() => {
    mensajesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [mensajes]);

  const reiniciarChat = () => {
    setEtapa("inicio");
    setRespuesta("");

    setDatos({
      consulta: "",
      nombre: "",
      email: "",
      proyecto: ""
    });

    setMensajes([
      {
        tipo: "bot",
        texto: "¡Hola! 👋 Soy el asistente de Nati. ¿En qué puedo ayudarte?"
      }
    ]);
  };
  //elegir tipo de consulta
  const elegirConsulta = (opcion) => {
    setDatos((prev) => ({ ...prev, consulta: opcion }));

    setMensajes((prev) => [
      ...prev,
      { tipo: "usuario", texto: opcion },
      {
        tipo: "bot",
        texto: "¡Genial! Para continuar, ¿cuál es tu nombre?"
      }
    ]);

    setEtapa("nombre");
  };

  //enviar cada respuesta
  const handleSend = async (e) => {
    e.preventDefault();
    const texto = respuesta.trim();
    if (!texto || enviando) return;

    //validar correo electrónico
    if (etapa === "email") {
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailValido.test(texto)) {
        setMensajes((prev) => [...prev, {
          tipo: "bot",
          texto: "El correo no parece válido. ¿Podrías revisarlo?"
        }]);
        setRespuesta("");
        return;
      }
    }

    const datosActualizados = { ...datos, [etapa]: texto };

    //si estamos en la última respuesta, enviar a formspree
    if (etapa === "proyecto") {
      setEnviando(true);
      try {
        const response = await fetch("https://formspree.io/f/xqpbddga", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            ...datosActualizados, _subject: "Nueva consulta de Nati Bot"
          })
        });
       
        if (!response.ok) {
          throw new Error("No se pudo enviar la consulta");
        }
        setDatos(datosActualizados);

        setMensajes((prev) => [...prev,
        { tipo: "usuario", texto },
        { tipo: "bot", texto: "Muchas gracias por compartir tu idea! Ya tenemos toda la información para continuar. En breve nos comunicaremos con vos." }
        ]);
        setEtapa("final");
        setRespuesta("");
      }
      catch (error) {
        setMensajes((prev) => [...prev,
        { tipo: "usuario", texto },
        { tipo: "bot", texto: "Ups, no pudimos enviar tu consulta. Por favor, intentá nuevamente." }
        ]);
        setRespuesta(texto);
      }
      finally {
        setEnviando(false);
      }
      return;
    }
    //guardar respuestas anteriores
    setDatos(datosActualizados);

    let siguienteEtapa = "";
    let mensajeBot = "";

    if (etapa === "nombre") {
      siguienteEtapa = "email";
      mensajeBot = "¡Mucho gusto," + texto + "!¿Cuál es tu correo electrónico?";
    }
    else if (etapa === "email") {
      siguienteEtapa = "proyecto";
      mensajeBot = "¡Perfecto! Ahora contame brevemente, ¿qué proyecto o consulta tenés en mente?";
    }

    setMensajes((prev) => [
      ...prev,
      { tipo: "usuario", texto },
      { tipo: "bot", texto: mensajeBot }
    ]);
    setEtapa(siguienteEtapa);
    setRespuesta("");
  };

  return (
    <section className="chatbot" id="contacto">
      <div className="section-heading">
        <h2>Hablemos de <span>tu proyecto</span></h2>
        <p>Estoy acá para ayudarte a dar el primer paso.</p>
      </div>

      <div className="chatbot-window">
        <div className="chatbot-top">
          <h3 className="hero-tag">✦ Nati Bot</h3>
          <span>En línea</span>
        </div>

        <div className="chatbot-messages">
          {mensajes.map((mensaje, index) => (
            <div
              key={index}
              className={`mensaje ${mensaje.tipo}`}
            >
              {mensaje.texto}
            </div>
          ))}
          <div ref={mensajesEndRef}></div>
        </div>

        {etapa === "inicio" && (
          <div className="chatbot-options">
            <button onClick={() => elegirConsulta("Desarrollo web")}>
              Desarrollo web
            </button>

            <button onClick={() => elegirConsulta("Diseño UX/UI")}>
              Diseño UX/UI
            </button>

            <button onClick={() => elegirConsulta("Otra consulta")}>
              Otra consulta
            </button>
          </div>
        )}
        {["nombre", "email", "proyecto"].includes(etapa) && (
          <form className="chatbot-input" onSubmit={handleSend}>
            <input
              required
              type={etapa === "email" ? "email" : "text"}
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
              placeholder={
                etapa === "nombre"
                  ? "Escribí tu nombre..."
                  : etapa === "email"
                    ? "Escribí tu correo..."
                    : "Contame sobre tu proyecto..."
              }
            />

            <button type="submit" disabled={enviando}>{enviando ? "Enviando..." : "Enviar"}</button>
          </form>
        )}
        {etapa === "final" && (
          <div className="chatbot-finish">
            <p>¡Gracias por comunicarte! 💜</p>

            <button className="btn-primary" onClick={reiniciarChat}>
              Iniciar nueva conversación
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Chatbot;
{/*
  *useState= guarda la etapa en la que está en la conversación
  puede ser inicio(elijo opcion), nombre, email, proyecto(descripción) 
  y final que muestra un agradecimiento.
setMensjes= agrega nuevos mensajes sin borrar los anteriores.
map()= recorre el arreglo de mensajes y muestra cada uno en pantalla.
cuando selecciono "desarrollo web", la función elegirConsulta() agrega 
su respuesta y una nueva respuesta del chatbot
* estado datos*= guarda información de la persona

*/}