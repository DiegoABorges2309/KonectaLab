import "./style/botones.css";
function BtnPrincipal({ texto, accion }: { texto: string; accion?: () => void }) {
  return (
    <button className={"btnPrincipal"} onClick={accion}>{texto}</button>
  );
}
export default BtnPrincipal;
