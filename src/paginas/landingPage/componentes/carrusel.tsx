import "./style/carrusel.css"
import fondoTrival from "../../../assets/imagenes/fondoTrival.webp"
import imagenCarrusel1 from "../../../assets/imagenes/carrusel1.webp"
import { DiccionarioEstados } from "./scripts/carrusel.ts";
import { CambiarEstadoSig } from "./scripts/carrusel.ts";

import { useState } from "react";

function Carrusel() {
  const [estadoPrimeraTarjeta, setEstadoPrimTar] = useState(1)
  const [estadoSegundaTarjeta, setEstadoSegunTar] = useState(3)
  const [estadoTerceraTarjeta, setEstadoTercTar] = useState(2)

  const ejecutarCambio = () => {
    console.log(DiccionarioEstados[estadoPrimeraTarjeta]);
    setEstadoPrimTar(CambiarEstadoSig(estadoPrimeraTarjeta));
    setEstadoSegunTar(CambiarEstadoSig(estadoSegundaTarjeta));
    setEstadoTercTar(CambiarEstadoSig(estadoTerceraTarjeta));
  }
  return (
    <section className="cuerpo-carrusel">
      <img
        className="fondo-trivial-img"
        src={fondoTrival} />
      <section className="seccion-sobre-fondo-trivial">
        <div className="div-texto">
          <div className="div-titulo">
            <h1 className="titulo oscuro">
              La tecnología no debería tener
            </h1>
            <h1 className="titulo emblematico">
              limites.
            </h1>
          </div>
          <p className="texto-div-texto">
            Aprender programación y administración de sistemas
            no debería depender de las capacidades de tu computadora.
          </p>
          <button onClick={ejecutarCambio}>Cambiar XD</button>
        </div>
        <div className="div-carrusel">
          <div
            className={"div-carrusel-tarjeta " + DiccionarioEstados[estadoPrimeraTarjeta]}
          >
            <div className="div-carrusel-tarjeta-divisor-img"
            >
              <img
                src={imagenCarrusel1}
                className="carrusel-img"
              />
            </div>
            <div className="div-carrusel-tarjeta-divisor-texto"
            >
              <h1 className="carrusel-tarjeta-texto-titulo">
                Tu espacio para aprender
              </h1>
              <p className="texto-div-texto carrusel-tarjeta-texto-descriptivo">
                En Konecta Lab queremos que tu aprendizaje vaya más allá de las clases
                Explora nuevas tecnologías, descubre herramientas y pon a prueba
                tus conocimientos en espacios diseñados para aprender haciendo.
              </p>
              <p className="texto-div-texto carrusel-tarjeta-texto-descriptivo">
                Cada experiencia es una oportunidad para desarrollar tus habilidades
                y descubrir todo lo que eres capaz de crear.
              </p>
            </div>
          </div>
          <div
            className={"div-carrusel-tarjeta " + DiccionarioEstados[estadoSegundaTarjeta]}
          >
            <div className="div-carrusel-tarjeta-divisor-img"
            >
              <img
                src={imagenCarrusel1}
                className="carrusel-img"
              />
            </div>
            <div className="div-carrusel-tarjeta-divisor-texto"
            >
              <h1 className="carrusel-tarjeta-texto-titulo">
                Tu espacio para aprender
              </h1>
              <p className="texto-div-texto carrusel-tarjeta-texto-descriptivo">
                En Konecta Lab queremos que tu aprendizaje vaya más allá de las clases
                Explora nuevas tecnologías, descubre herramientas y pon a prueba
                tus conocimientos en espacios diseñados para aprender haciendo.
              </p>
              <p className="texto-div-texto carrusel-tarjeta-texto-descriptivo">
                Cada experiencia es una oportunidad para desarrollar tus habilidades
                y descubrir todo lo que eres capaz de crear.
              </p>
            </div>

          </div>
          <div
            className={"div-carrusel-tarjeta " + DiccionarioEstados[estadoTerceraTarjeta]}
          >
            <div className="div-carrusel-tarjeta-divisor-img"
            >
              <img
                src={imagenCarrusel1}
                className="carrusel-img"
              />
            </div>
            <div className="div-carrusel-tarjeta-divisor-texto"
            >
              <h1 className="carrusel-tarjeta-texto-titulo">
                Tu espacio para aprender
              </h1>
              <p className="texto-div-texto carrusel-tarjeta-texto-descriptivo">
                En Konecta Lab queremos que tu aprendizaje vaya más allá de las clases
                Explora nuevas tecnologías, descubre herramientas y pon a prueba
                tus conocimientos en espacios diseñados para aprender haciendo.
              </p>
              <p className="texto-div-texto carrusel-tarjeta-texto-descriptivo">
                Cada experiencia es una oportunidad para desarrollar tus habilidades
                y descubrir todo lo que eres capaz de crear.
              </p>
            </div>

          </div>
        </div>
      </section>
    </section>
  );
}

export default Carrusel;
