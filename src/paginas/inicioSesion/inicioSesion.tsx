import "../landingPage/componentes/style/carrusel.css"
import "./inicioSesion.css"
import KonectalabLogo from "../../componentesGenerales/logo/konectaLab";
import BarraTexto from "../../componentesGenerales/inputs/barraTexto";
import Vinculo from "../landingPage/componentes/vinculos";
import BtnPrincipal from "../../componentesGenerales/botones/botonPrincipal";
import BtnSecundario from "../../componentesGenerales/botones/botonSecundario";
import BarraAlerta from "./componentes/barraAlerta";

import { useState } from "react";
import { LucideCircleX } from "lucide-react";


function InicioSesion({ inicioSesion = true }: { inicioSesion?: boolean }) {
  const [msgError, setMsgError] = useState("Error");
  const [esVisibleError, setEsVisibleError] = useState(false);
  const [esInicioSesion, setEsInicioSesion] = useState(inicioSesion);
  const [usuario, setUsuario] = useState("");
  const [email, setEmail] = useState("");
  const [contrasena, setContrasena] = useState("");

  const cambiarTextoUsuario = (texto: string) => {
    setMsgError("Error")
    console.log(usuario);
    setUsuario(texto);
  };
  const cambiarTextoContrasena = (texto: string) => {
    console.log(email);
    setContrasena(texto);
  };
  const cambiarTextoEmail = (texto: string) => {
    console.log(contrasena);
    setEmail(texto);
  };

  return (
    <div className="cuerpo-inicio-sesion">
      <BarraAlerta
        icono={LucideCircleX}
        ocultar={() => setEsVisibleError(false)}
        esVisible={esVisibleError}
        msg={msgError} />
      <section className="seccion-inicio-sesion">
        <div className={esInicioSesion ? "div-inicio-sesion inputs-iniciar-sesion" : "div-inicio-sesion inputs-registrar"}>
          <KonectalabLogo />
          <div className="div-inputs">
            <h1
              className="carrusel-tarjeta-texto-titulo violeta titulo-sesion">
              {esInicioSesion ? "Iniciar sesión" : "Registrarse"}
            </h1>
            <BarraTexto
              texto="Ejem: Juan1234..."
              titulo="Usuario:"
              esVisible={esInicioSesion}
              accion={cambiarTextoUsuario} />
            <BarraTexto
              texto="Ejem: juan1234@gmail.com..."
              titulo="Email:"
              esVisible={!esInicioSesion}
              accion={cambiarTextoEmail} />
            <BarraTexto
              titulo="Contraseña:"
              esPassword={true}
              accion={cambiarTextoContrasena} />
            <BarraTexto
              titulo="Confirme la contraseña:"
              esPassword={true}
              esVisible={!esInicioSesion}
              accion={cambiarTextoContrasena} />
            <Vinculo texto="¿Olvidaste tu contraseña?"
              esVisible={esInicioSesion} />
            <BtnPrincipal
              accion={() => setEsVisibleError(!esVisibleError)}
              texto={esInicioSesion ? "Iniciar sesión" : "Registrarse"} />
          </div>
        </div>
        <div className={esInicioSesion ? "div-panel-lateral panel-lateral-iniciar-sesion" : "div-panel-lateral panel-lateral-registrar"}>
          <h1
            className="carrusel-tarjeta-texto-titulo titulo-sesion claro">
            ¡Bienvenido a Konecta lab!
          </h1>
          <p
            className="texto-normal texto-claro centro-texto">
            {esInicioSesion ? `¿Aún no tienes una cuenta?\n
            ¡No te quedes fuera! Regístrate en Konecta lab y comienza a explorar 
            nuevos entornos, experimentar con tecnología y desarrollar tus 
            habilidades.`: `¿Ya tienes una cuenta?\n\n¡Qué bueno tenerte de vuelta!
            Inicia sesión y continúa aprendiendo, practicando y descubriendo
            todo lo que puedes crear con Konecta Lab.`}
          </p>
          <BtnSecundario
            texto={esInicioSesion ? "Registrarse" : "Iniciar sesion"}
            accion={() => setEsInicioSesion(!esInicioSesion)} />
        </div>
      </section>
    </div>
  );
}

export default InicioSesion;
