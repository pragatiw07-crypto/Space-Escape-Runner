import React from "react";
import { StyleSheet, Text, View } from "react-native";

type ScoreBoardProps = {
  score: number;
  highScore: number;
};

export default function ScoreBoard({ score, highScore }: ScoreBoardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.score}>⭐ Score: {score}</Text>

      <Text style={styles.highScore}>🏆 High Score: {highScore}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    alignItems: "center",
  },

  score: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  highScore: {
    color: "#FFD700",
    fontSize: 20,
    marginTop: 8,
  },
});
