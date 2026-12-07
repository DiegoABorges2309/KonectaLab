import "./style/vinculos.css"

type vinculoInter = {
  texto: string;
  link?: string;
}

function Vinculo({ texto, link = "#" }: vinculoInter) {
  return (
    <a href={link}>
      {texto}
    </a>
  );
}

export default Vinculo;
