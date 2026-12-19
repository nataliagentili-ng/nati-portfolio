import React from "react";
import Navbar from "./componentes/NavBar";
import Hero from "./componentes/Hero";
import Areas from "./componentes/Areas";
import Proyectos from "./componentes/Proyectos";
import SobreMi from "./componentes/SobreMi";
import Chatbot from "./componentes/Chatbot";
import Footer from "./componentes/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Areas />
        <Proyectos/>
        <SobreMi/>
        <Chatbot/>
      </main>
      <Footer/>
    </>
  );
}

export default App;