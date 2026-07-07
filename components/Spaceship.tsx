import React from "react";
import { Image, StyleSheet, View } from "react-native";
type SpaceshipProps = {
  shipX: number;
};

export default function Spaceship({ shipX }: SpaceshipProps) {
  return (
    <View
      style={[
        styles.container,
        {
          transform: [{ translateX: shipX }],
        },
      ]}
    >
      <Image
        source={require("../assets/images/spaceship.png")}
        style={styles.ship}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  ship: {
    width: 70,
    height: 70,
  },
});
