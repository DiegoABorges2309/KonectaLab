import "./style/apartadoFinal.css"
import BtnSecundario from "../../../componentesGenerales/botones/botonSecundario";

function ApartadoFinal() {
  return (
    <section className="seccion-apartado-final">
      <div className="div-apartado-final-fondo-trivial">
        <div className="div-apartado-final-titulos">
          <h1
            className="h1-apartado-final-titulos">
            Tu próximo paso comienza aquí.
          </h1>
          <h1
            className="h1-apartado-final-titulos">
            Es momento de llevar la teoría a la práctica.
          </h1>
        </div>
        <div
          className="div-apartado-final-textos">
          <p
            className="texto-normal texto-claro">
            Explora nuevos entornos, experimenta con
            tecnología y desarrolla las habilidades
            que te acercarán a tus metas.
          </p>
          <p
            className="texto-normal texto-claro">
            No importa desde dónde comiences ni qué
            dispositivo tengas. Konecta lab te ofrece
            un espacio para aprender, crear y descubrir
            todo lo que eres capaz de hacer.
          </p>
          <p
            className="texto-normal texto-claro">
            Tu laboratorio te está esperando.
          </p>
          <BtnSecundario
            texto="Comenzar a explorar" />
        </div>
      </div>
    </section>
  );
}

export function Konecta() {
  return (
    <section className="seccion-konecta">
      <h1>
        Konecta
      </h1>
    </section>
  );
}
export default ApartadoFinal;
