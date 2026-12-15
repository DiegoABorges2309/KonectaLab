import "./landingPage.css"
import Header from "./componentes/header"
import PanelDerecho from "../../componentesGenerales/movil/panelDerecho";
import Hero from "./componentes/hero.tsx"
import { useState } from "react"

function LandingPage() {
  const [panelEsVisible, setPanelEsVisible] = useState(false);
  return (
    <div className="cuerpo">
      <PanelDerecho
        esVisible={panelEsVisible}
        setEsVisible={() => setPanelEsVisible(!panelEsVisible)}
      />
      <Header setEsVisible={() => setPanelEsVisible(!panelEsVisible)} />
      <Hero />
      <h1>qweqweqw</h1>
    </div>
  );
}
export default LandingPage;
