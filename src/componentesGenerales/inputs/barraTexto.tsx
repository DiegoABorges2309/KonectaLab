import "./style/barraTexto.css"

interface BarraTextoInter {
  texto?: string;
  titulo?: string;
  esPassword?: boolean;
  esVisible?: boolean;
  accion: (texto: string) => void;
}

function BarraTexto({ texto, titulo, esPassword = false, esVisible = true, accion }: BarraTextoInter) {
  if (!esVisible) {
    return null;
  }
  return (
    <div className="div-barra-texto">
      <label>{titulo}</label>
      <input
        className="barra-texto"
        onChange={(e) => accion(e.target.value)}
        placeholder={texto}
        type={esPassword ? "password" : "text"} />
    </div>
  );
}
export default BarraTexto;
