import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type HomeScreenProps = {
  onStart: () => void;
};

export default function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 Space Escape Runner</Text>

      <Text style={styles.subtitle}>
        Dodge the asteroids and survive as long as possible!
      </Text>

      <View style={styles.scoreBox}>
        <Text style={styles.scoreText}>High Score : 0</Text>

        <Text style={styles.scoreText}>Best Time : 00:00</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={onStart}>
        <Text style={styles.buttonText}>▶ START GAME</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Built with React Native & Expo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101820",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  title: {
    fontSize: 34,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },

  subtitle: {
    color: "#B0BEC5",
    textAlign: "center",
    fontSize: 16,
    marginBottom: 40,
  },

  scoreBox: {
    width: "90%",
    backgroundColor: "#1C2A36",
    borderRadius: 15,
    padding: 20,
    marginBottom: 40,
  },

  scoreText: {
    color: "white",
    fontSize: 18,
    marginVertical: 5,
    textAlign: "center",
  },

  button: {
    backgroundColor: "#00C853",
    paddingHorizontal: 45,
    paddingVertical: 15,
    borderRadius: 12,
    elevation: 5,
  },

  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  footer: {
    position: "absolute",
    bottom: 30,
    color: "#90A4AE",
    fontSize: 14,
  },
});
