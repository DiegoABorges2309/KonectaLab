import "./style/botones.css";
import type { LucideIcon } from "lucide-react";

interface bntPrincipal {
  texto: string;
  accion?: () => void;
  icono?: LucideIcon | string;
  width?: number;
  height?: number;
}
function BtnPrincipal({ texto, accion, icono = "", width = 0, height = 0, }: bntPrincipal) {
  if (typeof icono != "string") {
    const Icono = icono;
    return (
      <button className={"btnPrincipal"} onClick={accion}>
        <Icono />
        {texto}
      </button>
    );

  }
  return (
    <button className={"btnPrincipal"} onClick={accion}>
      <img
        src={icono}
        width={width}
        height={height}
        alt="" />
      {texto}
    </button>
  );
}
export default BtnPrincipal;
