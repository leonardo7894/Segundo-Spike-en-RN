import { useState } from "react";
type Item = {
  id: string;
  nombre: string;
  estaChequeado: boolean;
};

export default function useListaDeCompras() {
  const [items, setItems] = useState<Item[]>([]);
  const [texto, guardarTexto] = useState("");

  const agregarItemdeCompra = () => {
    const textoRecortado = texto.trim();
    if (!textoRecortado) return;
    setItems((prev) => [
      ...prev,
      { id: String(Date.now()), nombre: textoRecortado, estaChequeado: false },
    ]);
    guardarTexto("");
  };

  const cambiarIcono = (id: string) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, estaChequeado: !it.estaChequeado } : it,
      ),
    );
  };

  const eliminarItemdeCompra = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return {
    guardarTexto,
    items,
    texto,
    agregarItemdeCompra,
    cambiarIcono,
    eliminarItemdeCompra,
  };
}
