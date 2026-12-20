import type { ReactNode } from "react";

export interface TarjetaCarruselInter {
  imagen: string;
  titulo: string;
  estado: number;
  accionBtn: () => void;
  children: ReactNode;
}

export const DiccionarioEstados: Record<number, string> = {
  1: "centro",
  2: "izquierda",
  3: "derecha"
}

export const CambiarEstadoSig = (estadoActual: number): number => {
  let estado: number = estadoActual + 1;
  if (estado > 3) {
    estado = 1;
  }
  return estado;
}
