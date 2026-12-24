import "./inicioSesion.css"
import "../landingPage/componentes/style/carrusel.css"
import KonectalabLogo from "../../componentesGenerales/logo/konectaLab";
import BarraTexto, { BarraTextoPassword } from "../../componentesGenerales/inputs/barraTexto";
import Vinculo from "../landingPage/componentes/vinculos";
import BtnPrincipal from "../../componentesGenerales/botones/botonPrincipal";

import { useState } from "react";

function InicioSesion() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");

  const cambiarTextoUsuario = (texto: string) => {
    setUsuario(texto);
  };
  const cambiarTextoContrasena = (texto: string) => {
    setContrasena(texto);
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
              titulo="Usuario:"
              accion={cambiarTextoUsuario} />
            <BarraTextoPassword
              titulo="Contraseña:"
              accion={cambiarTextoContrasena} />
            <Vinculo texto="Olvidaste tu contraseña?" />
            <BtnPrincipal texto="Iniciar sesión" />
          </div>
        </div>
        <div className="div-panel-lateral">
          <h1
            className="carrusel-tarjeta-texto-titulo titulo-sesion claro">
            Bienvenido a Konecta lab!
          </h1>
        </div>
      </section>
    </div>
  );
}

export default InicioSesion;
