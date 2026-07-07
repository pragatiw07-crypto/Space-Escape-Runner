import React from "react";
import { StyleSheet, Text } from "react-native";

type HighScoreProps = {
  highScore: number;
};

export default function HighScore({ highScore }: HighScoreProps) {
  return <Text style={styles.highScore}>🏆 High Score: {highScore}</Text>;
}

const styles = StyleSheet.create({
  highScore: {
    color: "#FFD700",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
  },
});
