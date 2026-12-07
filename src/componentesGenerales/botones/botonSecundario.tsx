import "./style/botones.css"
import type { BntPrincipalInter } from "./botonPrincipal"

function BtnSecundario({ texto, accion, icono }: BntPrincipalInter) {
  const Icono = icono;
  return (
    <button
      className="boton secundario"
      onClick={accion}>
      {Icono && <Icono />}
      {texto}
    </button>
  );
}
export default BtnSecundario;
