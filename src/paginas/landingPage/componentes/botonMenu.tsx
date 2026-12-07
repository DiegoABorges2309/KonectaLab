import type { BntPrincipalInter } from "../../../componentesGenerales/botones/botonPrincipal";
import "./style/botonMenu.css";

function BtnMenu({ texto = "", accion, icono }: BntPrincipalInter) {
  const Icono = icono;
  return (
    <button
      onClick={accion}>
      {Icono && <Icono />}
      {texto}
    </button>
  );
}

export default BtnMenu;
