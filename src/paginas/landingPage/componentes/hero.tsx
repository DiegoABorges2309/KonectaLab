import "./style/hero.css"
import pythonIcon from "../../../assets/imagenes/pythonICON.webp"
import postgresSQlIcon from "../../../assets/imagenes/postgresSQLICON.webp"
import linuxIcon from "../../../assets/imagenes/linuxIcon.webp"
import heroImage from "../../../assets/imagenes/heroImage.webp"
import heroImageMovil from "../../../assets/imagenes/heroImageMovil.webp"
import TarjetaTecnologia from "./tarjetaDeTecnologias";
import { LinkBotonPrincipal, LinkBotonSecundario } from "../../../componentesGenerales/inputs/linkBoton"

function Hero() {
  return (
    <section className="cuerpo-hero">
      <img
        src={heroImage}
        className="hero-image"
      />
      <img
        src={heroImageMovil}
        className="hero-image-movil"
      />
      <div className="textos-div">
        <h1 className="titulo-h1">
          Tu laboratorio tecnológico, sin límites.
        </h1>
        <div className="div-movil">
          <p
            className="texto texto-principal"
          >Aprende tecnología sin límites ni instalaciones complicadas.</p>
          <p
            className="texto texto-secundario"
          >Explora laboratorios virtuales desde tu navegador.
          </p>
          <div className="botones-div botones-movil">
            <LinkBotonSecundario
              texto="Explorar laboratorios"
              url="/inicioSesion"
            />
            <LinkBotonPrincipal
              texto="Descubrir NEXORA AI"
            />
          </div>
        </div>
        <div className="botones-div tarjeta-div">
          <TarjetaTecnologia
            texto="Python"
            imagen={pythonIcon}
          />
          <TarjetaTecnologia
            texto="Base de datos"
            imagen={postgresSQlIcon}
          />
          <TarjetaTecnologia
            texto="Linux"
            imagen={linuxIcon}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
