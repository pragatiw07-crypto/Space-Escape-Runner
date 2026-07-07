import React from "react";
import { StyleSheet, Text, View } from "react-native";

type ExplosionProps = {
  visible: boolean;
};

export default function Explosion({ visible }: ExplosionProps) {
  if (!visible) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.explosion}>💥</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: "45%",
    left: "45%",
    justifyContent: "center",
    alignItems: "center",
  },

  explosion: {
    fontSize: 70,
  },
});
