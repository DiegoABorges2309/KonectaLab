import "./style/barraTexto.css"

interface BarraTextoInter {
  texto?: string;
  titulo?: string;
  accion: (texto: string) => void;
}

function BarraTexto({ texto, titulo, accion }: BarraTextoInter) {
  return (
    <div className="div-barra-texto">
      <label>{titulo}</label>
      <input
        className="barra-texto"
        onChange={(e) => accion(e.target.value)}
        placeholder={texto}
        type="text" />
    </div>
  );
}

export default BarraTexto;
