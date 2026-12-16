import "./style/carrusel.css"
import fondoTrival from "../../../assets/imagenes/fondoTrival.webp"

function Carrusel() {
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
        </div>

      </section>
    </section>
  );
}

export default Carrusel;
