import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type GameOverScreenProps = {
  score: number;
  onRestart: () => void;
};

export default function GameOverScreen({
  score,
  onRestart,
}: GameOverScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>💥 GAME OVER 💥</Text>

      <Text style={styles.score}>Final Score : {score}</Text>

      <TouchableOpacity style={styles.button} onPress={onRestart}>
        <Text style={styles.buttonText}>🔄 PLAY AGAIN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101820",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#FF3B30",
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 20,
  },

  score: {
    color: "white",
    fontSize: 24,
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#00C853",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
