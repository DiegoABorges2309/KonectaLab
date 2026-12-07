import "./style/botones.css";
import type { LucideIcon } from "lucide-react";

export interface BntPrincipalInter {
  texto: string;
  accion?: () => void;
  icono?: LucideIcon;
}

function BtnPrincipal({ texto, accion, icono }: BntPrincipalInter) {
  const Icono = icono;
  return (
    <button
      className="boton principal"
      onClick={accion}>
      {Icono && <Icono />}
      {texto}
    </button>
  );
}
export default BtnPrincipal;
