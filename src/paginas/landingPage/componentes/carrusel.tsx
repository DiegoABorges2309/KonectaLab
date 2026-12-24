import "./style/carrusel.css"
import fondoTrival from "../../../assets/imagenes/fondoTrival.webp"
import imagenCarrusel1 from "../../../assets/imagenes/carrusel1.webp"
import imagenCarrusel2 from "../../../assets/imagenes/carrusel2.webp"
import imagenCarrusel3 from "../../../assets/imagenes/carrusel3.webp"
import BtnSecundario from "../../../componentesGenerales/botones/botonSecundario.tsx"
import { DiccionarioEstados } from "./scripts/carrusel.ts";
import { CambiarEstadoSig } from "./scripts/carrusel.ts";
import type { TarjetaCarruselInter } from "./scripts/carrusel.ts";

import { useState } from "react";
import { LucideArrowBigRight } from "lucide-react"

function Carrusel() {
  const [estadoPrimeraTarjeta, setEstadoPrimTar] = useState(1)
  const [estadoSegundaTarjeta, setEstadoSegunTar] = useState(3)
  const [estadoTerceraTarjeta, setEstadoTercTar] = useState(2)

  const ejecutarCambio = () => {
    console.log("hola");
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
        </div>
        <div className="div-carrusel">
          <TarjetaCarrusel
            imagen={imagenCarrusel1}
            titulo="Tu espacio para aprender"
            estado={estadoPrimeraTarjeta}
            accionBtn={ejecutarCambio}
          >
            <p
              className="carrusel-tarjeta-texto-descriptivo" >
              En Konecta Lab queremos que tu aprendizaje vaya más allá de
              las clases. Explora nuevas tecnologías, descubre herramientas
              y pon a prueba tus conocimientos en espacios diseñados para
              aprender haciendo.
            </p>
            <p
              className="carrusel-tarjeta-texto-descriptivo" >
              Cada experiencia es una oportunidad para desarrollar
              tus habilidades y descubrir todo lo que eres capaz de crear.
            </p>
          </TarjetaCarrusel>
          <TarjetaCarrusel
            imagen={imagenCarrusel2}
            titulo="Programa sin límites"
            estado={estadoSegundaTarjeta}
            accionBtn={ejecutarCambio}>
            <p
              className="carrusel-tarjeta-texto-descriptivo" >
              Explora diferentes lenguajes de programación y descubre nuevas
              formas de desarrollar tus ideas. Escribe y ejecuta código
              directamente desde tu navegador, experimenta con entornos
              virtuales y pon a prueba tus conocimientos.
            </p>
            <p
              className="carrusel-tarjeta-texto-descriptivo" >
              Cada práctica te permitirá comprender mejor cómo funciona la tecnología y
              adquirir habilidades que podrás aplicar en tus propios proyectos.
            </p>
          </TarjetaCarrusel>
          <TarjetaCarrusel
            imagen={imagenCarrusel3}
            titulo="Siempre contigo"
            estado={estadoTerceraTarjeta}
            accionBtn={ejecutarCambio} >
            <p
              className="carrusel-tarjeta-texto-descriptivo" >
              Accede a tus laboratorios desde cualquier dispositivo y continúa aprendiendo
              estés donde estés. Ya sea desde tu teléfono, laptop o computadora, tendrás
              la libertad de explorar, practicar y avanzar a tu propio ritmo.
            </p>
            <p
              className="carrusel-tarjeta-texto-descriptivo" >
              Tu aprendizaje no tiene por qué detenerse por el dispositivo que utilices.
              Siempre tendrás nuevas oportunidades para seguir experimentando.
            </p>
          </TarjetaCarrusel>
        </div>
      </section>
    </section>
  );
}

function TarjetaCarrusel(
  { imagen,
    titulo,
    estado,
    accionBtn,
    children }: TarjetaCarruselInter) {
  return (
    <div
      className={"div-carrusel-tarjeta " + DiccionarioEstados[estado]}>
      <div
        className="div-carrusel-tarjeta-divisor-img">
        <img
          src={imagen}
          className="carrusel-img"
        />
      </div>
      <div
        className="div-carrusel-tarjeta-divisor-texto">
        <h1
          className="carrusel-tarjeta-texto-titulo violeta">
          {titulo}
        </h1>
        <div
          className="div-children">
          {children}
        </div>
        <BtnSecundario
          texto="Siguiente"
          icono={LucideArrowBigRight}
          accion={accionBtn}
        />
      </div>
    </div>
  );
}

export default Carrusel;
