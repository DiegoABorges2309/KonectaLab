import "./style/linkBoton.css"
import "../botones/style/botones.css"
import { Link } from "react-router-dom"

interface LinkBotonInter {
  texto: string;
  esVisible?: boolean;
  url?: string;
}

export function LinkBotonPrincipal({ texto, esVisible = true, url = "#" }: LinkBotonInter) {
  if (!esVisible) {
    return null;
  }
  return (
    <Link
      className="link-boton texto-normal-inter centro-texto claro principal"
      to={url}>
      {texto}
    </Link>
  );
}

export function LinkBotonSecundario({ texto, esVisible = true, url = "#" }: LinkBotonInter) {
  if (!esVisible) {
    return null;
  }
  return (
    <Link
      className="link-boton texto-normal-inter centro-texto claro secundario"
      to={url}>
      {texto}
    </Link>
  );
}

