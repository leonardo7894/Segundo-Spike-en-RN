import useListaDeCompras from "@/hooks/useListaCompras";
import { FormularioParaAgregarNuevoItem } from "@/src/componentes/FormularioParaAgregarNuevoItem";
import { TituloPagina } from "@/src/componentes/TituloPagina";
import React from "react";
import {
  FlatList,
  ListRenderItem,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Contenedor } from "./Contenedor";
type Item = {
  id: string;
  nombre: string;
  estaChequeado: boolean;
};

export default function App() {
  const {
    items,
    texto,
    guardarTexto,
    cambiarIcono,
    eliminarItemdeCompra,
    agregarItemdeCompra,
  } = useListaDeCompras();

  const TargetaParaItemdeCompra = ({ item }: { item: Item }) => (
    <Pressable
      onPress={() => cambiarIcono(item.id)}
      onLongPress={() => eliminarItemdeCompra(item.id)}
      style={styles.row}
    >
      <Text style={[styles.rowText, item.estaChequeado && styles.done]}>
        {item.nombre}
      </Text>

      <Text
        style={[
          styles.pill,
          item.estaChequeado ? styles.pillDone : styles.pillTodo,
        ]}
      >
        {item.estaChequeado ? "✔" : "•"}
      </Text>
    </Pressable>
  );

  return (
    <Contenedor>
      <TituloPagina />
      <FormularioParaAgregarNuevoItem
        texto={texto}
        alIntroducirTexto={guardarTexto}
        alAgregarunItem={agregarItemdeCompra}
      />
      <ListaDeCompras
        items={items}
        ComponenteParaCadaItem={({ item }) => (
          <TargetaParaItemdeCompra item={item} />
        )}
      />
    </Contenedor>
  );
}

const ListaDeCompras = ({
  items,
  ComponenteParaCadaItem,
}: {
  items: Item[];
  ComponenteParaCadaItem: ListRenderItem<Item>;
}) => {
  return (
    <FlatList<Item>
      data={items}
      keyExtractor={(it) => it.id}
      renderItem={ComponenteParaCadaItem}
      ListEmptyComponent={
        <Text style={styles.empty}>Sin productos. ¡Agregá el primero! 😊</Text>
      }
      ItemSeparatorComponent={() => <View style={styles.sep} />}
      contentContainerStyle={{ paddingBottom: 32 }}
    />
  );
};

export const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginTop: 12 },
  inputRow: { flexDirection: "row", gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
  },
  addBtn: {
    backgroundColor: "#1e90ff",
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addTxt: { color: "#fff", fontWeight: "600" },
  row: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowText: { fontSize: 16 },
  done: { textDecorationLine: "line-through", color: "#999" },
  pill: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    textAlign: "center",
    textAlignVertical: "center",
    fontWeight: "700",
  },
  pillTodo: { backgroundColor: "#eee", color: "#666" },
  pillDone: { backgroundColor: "#2ecc71", color: "#fff" },
  sep: { height: 1, backgroundColor: "#eee" },
  empty: { textAlign: "center", color: "#777", marginTop: 24 },
});
