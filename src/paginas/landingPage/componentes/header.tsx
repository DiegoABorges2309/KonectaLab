import "./style/header.css"
import KonectalabLogo from "../../../componentesGenerales/logo/konectaLab";
import Vinculo from "./vinculos";
import BtnPrincipal from "../../../componentesGenerales/botones/botonPrincipal";
import BtnSecundario from "../../../componentesGenerales/botones/botonSecundario";
import BtnMenu from "./botonMenu";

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
      <BtnSecundario
        texto="Registrarse"
        icono={LucideUserRoundPlus}
      />
      <BtnPrincipal
        texto="Iniciar Sesión"
        icono={LucideUserRound}
      />
    </>
  );
}

export default Header;
