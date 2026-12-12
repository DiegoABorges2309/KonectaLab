import "./style/panelDerecho.css"
import "../../paginas/landingPage/componentes/style/header.css"
import { SeccionVinculos } from "../../paginas/landingPage/componentes/header";
import { SeccionBotones } from "../../paginas/landingPage/componentes/header";

import { LucideLogOut } from "lucide-react";

function PanelDerecho({ esVisible, setEsVisible }: { esVisible?: boolean; setEsVisible: () => void }) {
  return (
    <section className={esVisible ? "menu seccion-mobiles animacion" : "menu seccion-mobiles"}>
      <h1 className="menu-h1">
        Menu
      </h1>
      <hr className="line" />
      <section className="seccion-vinculos-movil">
        <SeccionVinculos />
      </section>
      <hr className="line" />
      <section className="seccion-botones-movil">
        <SeccionBotones />
      </section>
      <hr className="line" />
      <button
        className="btn-volver"
        onClick={setEsVisible}
      >
        <LucideLogOut />
        Volver
      </button>
    </section>
  );
}

export default PanelDerecho;
