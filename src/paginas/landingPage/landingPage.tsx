import "./landingPage.css"
import Header from "./componentes/header"
import PanelDerecho from "../../componentesGenerales/movil/panelDerecho";
import Hero from "./componentes/hero.tsx"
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
      <Hero />
    </div>
  );
}
export default LandingPage;
