import "./landingPage.css"
import Header from "./componentes/header"
import PanelDerecho from "../../componentesGenerales/movil/panelDerecho";

import { useState } from "react"

function LandingPage() {
  const [panelEsVisible, setPanelEsVisible] = useState(false);
  return (
    <div className="cuerpo">
      <Header setEsVisible={() => setPanelEsVisible(!panelEsVisible)} />
      <PanelDerecho
        esVisible={panelEsVisible}
        setEsVisible={() => setPanelEsVisible(!panelEsVisible)}
      />
    </div>
  );
}
export default LandingPage;
