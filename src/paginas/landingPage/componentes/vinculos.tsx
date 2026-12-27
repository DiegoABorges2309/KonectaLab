import "./style/vinculos.css"

type vinculoInter = {
  texto: string;
  esVisible?: boolean;
  link?: string;
}

function Vinculo({ texto, esVisible = true, link = "#" }: vinculoInter) {
  if (!esVisible) {
    return null;
  }

  return (
    <a
      className="link"
      href={link}>
      {texto}
    </a>
  );
}

export default Vinculo;
