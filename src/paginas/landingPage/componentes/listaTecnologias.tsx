import "./style/listaTecnologias.css"
import "./style/carrusel.css"
import servidorVioletIcon from "../../../assets/imagenes/servidorVioletIcon.webp"
import baseDatosVioletIcon from "../../../assets/imagenes/dataBaseVioletIcon.webp"
import pythonVioletIcon from "../../../assets/imagenes/pythonVioletIcon.webp"
import linuxVioletIcon from "../../../assets/imagenes/linuxVioletIcon.webp"
import robotOrbita from "../../../assets/imagenes/robotOrbita.webp"
import type { ReactNode } from "react";
function ListaTecnologias() {
  return (
    <section className="seccion-lista-tecnologias">
      <h1 className="titulo oscuro">
        Todo lo que necesitas para experimentar.
      </h1>
      <div className="div-lista-tecnologias">
        <div className="div-lista">
          <TarjetaTecnologias
            titulo="Servidores"
            imagen={servidorVioletIcon}>
            <p className="carrusel-tarjeta-texto-descriptivo texto-tecnologias">
              Aprende sobre servicios, administración de servidores
              y configuración de infraestructura.
            </p>
          </TarjetaTecnologias>
          <TarjetaTecnologias
            titulo="Base de datos"
            imagen={baseDatosVioletIcon}>
            <p className="carrusel-tarjeta-texto-descriptivo texto-tecnologias">
              Practica consultas SQL,
              diseña estructuras y
              experimenta con bases de datos.
            </p>
          </TarjetaTecnologias>
          <TarjetaTecnologias
            titulo="Programación"
            imagen={pythonVioletIcon}>
            <p className="carrusel-tarjeta-texto-descriptivo texto-tecnologias">
              Escribe y ejecuta código en diferentes lenguajes de
              programación, incluyendo Python y js.
            </p>
          </TarjetaTecnologias>
          <TarjetaTecnologias
            titulo="Linux y Terminales"
            imagen={linuxVioletIcon}>
            <p className="carrusel-tarjeta-texto-descriptivo texto-tecnologias">
              Explora sistemas operativos, comandos, administración
              de archivos y herramientas de Linux.
            </p>
          </TarjetaTecnologias>
        </div>
        <div className="div-imagen-mensaje">
          <img
            src={robotOrbita} />
          <p
            className="carrusel-tarjeta-texto-descriptivo texto-tecnologias">
            En Konecta creemos que aprender tecnología va más allá
            de conocer herramientas: se trata de experimentar,
            superar desafíos y descubrir todo lo que puedes crear.
          </p>
        </div>
      </div>
    </section>
  );
}

function TarjetaTecnologias({ children, titulo, imagen }:
  { children: ReactNode, titulo: string, imagen: string }) {
  return (
    <section className="seccion-tarjeta-tecnologicas">
      <div className="div-titulo-tecnologias">
        <img
          className="titulo-tecnologias-img"
          src={imagen} />
        <h1 className="carrusel-tarjeta-texto-titulo violeta">
          {titulo}
        </h1>
      </div>
      {children}
    </section>
  );
}

export default ListaTecnologias;
