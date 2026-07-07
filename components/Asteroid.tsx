import React from "react";
import { Image, StyleSheet, View } from "react-native";

type AsteroidProps = {
  asteroidX: number;
  asteroidY: number;
};

export default function Asteroid({ asteroidX, asteroidY }: AsteroidProps) {
  return (
    <View
      style={[
        styles.container,
        {
          transform: [{ translateX: asteroidX }, { translateY: asteroidY }],
        },
      ]}
    >
      <Image
        source={require("../assets/images/asteroid.png")}
        style={styles.asteroid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 70,
    left: "50%",
    justifyContent: "center",
    alignItems: "center",
  },

  asteroid: {
    width: 50,
    height: 50,
  },
});
