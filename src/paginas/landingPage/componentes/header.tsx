import "./style/header.css"
import KonectalabLogo from "../../../componentesGenerales/logo/konectaLab";
import Vinculo from "./vinculos";
import BtnMenu from "./botonMenu";
import { LinkBotonPrincipal, LinkBotonSecundario } from "../../../componentesGenerales/inputs/linkBoton";

import { LucideUserRound } from "lucide-react";
import { LucideUserRoundPlus } from "lucide-react";
import { LucideTextAlignJustify } from "lucide-react";


function Header({ setEsVisible }: { setEsVisible: () => void }) {
  return (
    <section className="seccion-encabezado">
      <header className="encabezado">
        <KonectalabLogo />
        <section className={"seccion-vinculos"}>
          <SeccionVinculos />
        </section>
        <section className={"seccion-botones"}>
          <SeccionBotones />
        </section>
        <section className={"seccion-mobiles"}>
          <BtnMenu
            texto=""
            accion={setEsVisible}
            icono={LucideTextAlignJustify} />
        </section>
      </header>
    </section>
  );
}

export function SeccionVinculos() {
  return (
    <>
      <Vinculo texto="Inicio" />
      <Vinculo texto="Servicios" />
      <Vinculo texto="Contactos" />
      <Vinculo texto="¿Quienes somos?" />
    </>
  );
}

export function SeccionBotones() {
  return (
    <>
      <LinkBotonSecundario
        texto="Registrarse"
        icono={LucideUserRoundPlus}
        url="/registroUsuario"
      />
      <LinkBotonPrincipal
        texto="Iniciar Sesión"
        icono={LucideUserRound}
        url="/inicioSesion"
      />
    </>
  );
}

export default Header;
