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
          <p className="texto-normal centro-texto texto-oscuro w-mid">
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
              className="texto-normal texto-oscuro" >
              En Konecta Lab queremos que aprendas más allá de las clases.
            </p>
            <p
              className="texto-normal texto-oscuro" >
              Explora nuevas tecnologías, descubre herramientas y pon a
              prueba tus conocimientos mientras desarrollas tus habilidades
              y das vida a tus ideas.
            </p>
          </TarjetaCarrusel>
          <TarjetaCarrusel
            imagen={imagenCarrusel2}
            titulo="Programa sin límites"
            estado={estadoSegundaTarjeta}
            accionBtn={ejecutarCambio}>
            <p
              className="texto-normal texto-oscuro" >
              Explora diferentes lenguajes de programación y descubre nuevas
              formas de crear.
            </p>
            <p
              className="texto-normal texto-oscuro" >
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
              className="texto-normal texto-oscuro" >
              Accede a tus laboratorios desde cualquier dispositivo y continúa aprendiendo
              a tu manera.
            </p>
            <p
              className="texto-normal texto-oscuro" >
              Explora, practica y desarrolla tus habilidades desde tu teléfono, laptop o
              computadora, sin importar dónde estés.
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
