import "./logos.css"
import konectalogo from "../../assets/imagenes/iconoKonectaLab.webp"
function KonectalabLogo() {
  return (
    <div className="base konectaLab">
      <img src={konectalogo} />
      <p className="konecta">Konecta</p>
      <p className="lab">Lab</p>

    </div>
  );
}

export default KonectalabLogo;
