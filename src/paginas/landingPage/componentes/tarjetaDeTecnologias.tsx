import "./style/tarjetaDeTecnologias.css"
function TarjetaTecnologia(
  { texto, imagen }: { texto: string, imagen: string }) {
  return (
    <div className="tarjeta">
      {texto}
      <img
        className="icono-tarjeta"
        src={imagen}
      />
    </div>
  );
}

export default TarjetaTecnologia;
