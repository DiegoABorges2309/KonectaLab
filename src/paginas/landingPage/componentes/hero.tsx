import "./style/hero.css"
import pythonIcon from "../../../assets/imagenes/pythonICON.webp"
import postgresSQlIcon from "../../../assets/imagenes/postgresSQLICON.webp"
import linuxIcon from "../../../assets/imagenes/linuxIcon.webp"
import heroImage from "../../../assets/imagenes/heroImage.webp"
import heroImageMovil from "../../../assets/imagenes/heroImageMovil.webp"
import BtnPrincipal from "../../../componentesGenerales/botones/botonPrincipal";
import BtnSecundario from "../../../componentesGenerales/botones/botonSecundario";
import TarjetaTecnologia from "./tarjetaDeTecnologias";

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
          >Aprende tecnologías experimentando por tu cuenta,
            sin la necesidad de una computadora o de tenerlo todo en local.</p>
          <p
            className="texto texto-secundario"
          >Accede a entornos virtuales de desarrollo directamente desde tu navegador.
          </p>
          <div className="botones-div botones-movil">
            <BtnSecundario
              texto="Explorar laboratorios"
            />
            <BtnPrincipal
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
