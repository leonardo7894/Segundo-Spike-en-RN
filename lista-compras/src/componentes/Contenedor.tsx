import React, { ReactNode } from "react";
import { View } from "react-native";
import { styles } from "../../app/(tabs)/index";

export const Contenedor = ({ children }: { children: ReactNode }) => {
  return <View style={styles.container}>{children}</View>;
};
