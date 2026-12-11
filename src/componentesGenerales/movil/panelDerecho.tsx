import "./style/panelDerecho.css"
import "../../paginas/landingPage/componentes/style/header.css"
import BtnPrincipal from "../botones/botonPrincipal";

function PanelDerecho({ esVisible, setEsVisible }: { esVisible?: boolean; setEsVisible: () => void }) {
  return (
    <section className={esVisible ? "menu seccion-mobiles animacion" : "menu seccion-mobiles"}>
      <BtnPrincipal
        texto="Ocultar"
        accion={setEsVisible}
      />
    </section>
  );
}

export default PanelDerecho;
