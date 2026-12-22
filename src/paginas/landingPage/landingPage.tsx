import "./landingPage.css"
import Header from "./componentes/header"
import PanelDerecho from "../../componentesGenerales/movil/panelDerecho";
import Hero from "./componentes/hero.tsx"
import Carrusel from "./componentes/carrusel.tsx";
import ListaTecnologias from "./componentes/listaTecnologias.tsx";
import ApartadoFinal from "./componentes/apartadoFinal.tsx";
import { Konecta } from "./componentes/apartadoFinal.tsx";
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
      <Carrusel />
      <ListaTecnologias />
      <ApartadoFinal />
      <Konecta />
    </div>
  );
}
export default LandingPage;
