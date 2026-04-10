import React from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { styles } from "../../app/(tabs)/index";

export const FormularioParaAgregarNuevoItem = ({
  texto,
  alIntroducirTexto,
  alAgregarunItem,
}: {
  texto: string;
  alIntroducirTexto: (texto: string) => void;
  alAgregarunItem: () => void;
}) => {
  return (
    <View style={styles.inputRow}>
      <TextInput
        value={texto}
        onChangeText={alIntroducirTexto}
        placeholder="Agregar producto (ej: Leche)"
        style={styles.input}
        returnKeyType="done"
        onSubmitEditing={alAgregarunItem}
      />

      <Pressable style={styles.addBtn} onPress={alAgregarunItem}>
        <Text style={styles.addTxt}>Agregar</Text>
      </Pressable>
    </View>
  );
};
