import "./style/hero.css"
import heroImage from "../../../assets/imagenes/heroImage.webp"
import BtnPrincipal from "../../../componentesGenerales/botones/botonPrincipal";
import BtnSecundario from "../../../componentesGenerales/botones/botonSecundario";

function Hero() {
  return (
    <section className="cuerpo-hero">
      <img
        src={heroImage}
        className="hero-image"
      />
      <div className="textos-div">
        <h1 className="titulo-h1">
          Tu laboratorio tecnológico, sin límites.
        </h1>
        <p
          className="texto texto-principal"
        >Aprende tecnologías experimentando por tu cuenta,
          sin la necesidad de una computadora o de tenerlo todo en local.</p>
        <p
          className="texto texto-secundario"
        >Accede a entornos virtuales de desarrollo directamente desde tu navegador.
        </p>
        <div className="botones-div">
          <BtnSecundario
            texto="Explorar laboratorios"
          />
          <BtnPrincipal
            texto="Descubrir NEXORA AI"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
