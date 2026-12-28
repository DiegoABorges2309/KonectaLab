import "./style/barraAlerta.css"
import { LucideX, type LucideIcon } from "lucide-react";

interface BarraAlertaInter {
  msg: string;
  icono: LucideIcon;
  esVisible: boolean;
  ocultar: () => void;
}

function BarraAlerta({ msg, esVisible, ocultar, icono }: BarraAlertaInter) {
  const Icono = icono;
  return (
    <section
      className={esVisible ? "seccion-barra-alerta entrada" : "seccion-barra-alerta salida"}>
      {Icono && <Icono className="icono" color="rgb(255, 0, 0)" />}
      <p className="texto-normal texto-oscuro">
        {msg}
      </p>
      <button
        onClick={ocultar}
        className="boton-x">
        < LucideX />
      </button>
    </section>
  );
}

export default BarraAlerta;
