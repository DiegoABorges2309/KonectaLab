import "./style/linkBoton.css"
import "../botones/style/botones.css"
import { Link } from "react-router-dom"
import type { LucideIcon } from "lucide-react/types";

interface LinkBotonInter {
  texto: string;
  icono?: LucideIcon;
  esVisible?: boolean;
  url?: string;
}

export function LinkBotonPrincipal({ texto, icono, esVisible = true, url = "#" }: LinkBotonInter) {
  const Icono = icono;
  if (!esVisible) {
    return null;
  }
  return (
    <Link
      className="link-boton texto-normal-inter centro-texto claro principal"
      to={url}>
      {Icono && <Icono />}
      {texto}
    </Link>
  );
}

export function LinkBotonSecundario({ texto, icono, esVisible = true, url = "#" }: LinkBotonInter) {
  const Icono = icono;
  if (!esVisible) {
    return null;
  }
  return (
    <Link
      className="link-boton texto-normal-inter centro-texto claro secundario"
      to={url}>
      {Icono && <Icono />}
      {texto}
    </Link>
  );
}

