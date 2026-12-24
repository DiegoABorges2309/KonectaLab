import "./inicioSesion.css"
import "../landingPage/componentes/style/carrusel.css"
import KonectalabLogo from "../../componentesGenerales/logo/konectaLab";
import BarraTexto from "../../componentesGenerales/inputs/barraTexto";
import { useState } from "react";

function InicioSesion() {
  const [usuario, setUsuario] = useState("");
  const probando = (texto: string) => {
    setUsuario(texto);
    console.log(usuario);
  };
  return (
    <div className="cuerpo-inicio-sesion">
      <section className="seccion-inicio-sesion">
        <div className="div-inicio-sesion">
          <KonectalabLogo />
          <div className="div-inputs">
            <h1
              className="carrusel-tarjeta-texto-titulo titulo-sesion">
              Iniciar sesión
            </h1>
            <BarraTexto
              texto="Ejem: Juan1234"
              titulo="Usuario"
              accion={probando} />
          </div>
        </div>
        <div className="div-panel-lateral"></div>
      </section>
    </div>
  );
}

export default InicioSesion;
