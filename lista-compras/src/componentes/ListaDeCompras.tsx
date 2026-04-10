import { Item } from "@/src/tipos/Item";
import React from "react";
import { FlatList, ListRenderItem, Text, View } from "react-native";
import { styles } from "../../app/(tabs)/index";

export const ListaDeCompras = ({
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
