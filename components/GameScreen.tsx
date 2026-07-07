import React, { useEffect, useState } from "react";
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Asteroid from "./Asteroid";
import Explosion from "./Explosion";
import GameOverScreen from "./GameOverScreen";
import ScoreBoard from "./ScoreBoard";
import Spaceship from "./Spaceship";
export default function GameScreen() {
  const [shipX, setShipX] = useState(0);

  const [asteroidX, setAsteroidX] = useState(Math.random() * 250 - 125);

  const [asteroidY, setAsteroidY] = useState(0);

  const [score, setScore] = useState(0);

  const [gameOver, setGameOver] = useState(false);

  const [highScore, setHighScore] = useState(0);

  const [showExplosion, setShowExplosion] = useState(false);

  useEffect(() => {
    if (gameOver) return;

    const timer = setInterval(() => {
      setAsteroidY((prevY) => {
        const newY = prevY + 8;

        // Collision Detection
        if (Math.abs(shipX - asteroidX) < 40 && newY > 420) {
          setShowExplosion(true);

          setTimeout(() => {
            setGameOver(true);
          }, 700);
          return prevY;
        }

        // Asteroid crossed the screen
        if (newY > 520) {
          setScore((prev) => {
            const newScore = prev + 1;

            if (newScore > highScore) {
              setHighScore(newScore);
            }

            return newScore;
          });

          setAsteroidX(Math.random() * 250 - 125);

          return 0;
        }

        return newY;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [shipX, asteroidX, gameOver]);

  const moveLeft = () => {
    if (shipX > -140) {
      setShipX(shipX - 20);
    }
  };

  const moveRight = () => {
    if (shipX < 140) {
      setShipX(shipX + 20);
    }
  };

  const restartGame = () => {
    setGameOver(false);
    setScore(0);
    setShipX(0);
    setAsteroidY(0);
    setAsteroidX(Math.random() * 250 - 125);
  };
  if (gameOver) {
    return <GameOverScreen score={score} onRestart={restartGame} />;
  }

  return (
    <ImageBackground
      source={require("../assets/images/background.png")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <ScoreBoard score={score} highScore={highScore} />

        <Asteroid asteroidX={asteroidX} asteroidY={asteroidY} />

        <View style={styles.gameArea}>
          <Explosion visible={showExplosion} />

          <Spaceship shipX={shipX} />

          <View style={styles.controls}>
            <TouchableOpacity style={styles.button} onPress={moveLeft}>
              <Text style={styles.buttonText}>⬅️</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={moveRight}>
              <Text style={styles.buttonText}>➡️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101820",
  },

  score: {
    color: "white",
    fontSize: 24,
    textAlign: "center",
    marginTop: 50,
    fontWeight: "bold",
  },

  gameArea: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 40,
  },

  spaceship: {
    marginBottom: 40,
  },

  ship: {
    fontSize: 55,
  },

  controls: {
    flexDirection: "row",
    gap: 25,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#00C853",
    width: 70,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 35,
    elevation: 5,
  },

  buttonText: {
    fontSize: 28,
    color: "white",
  },

  gameOver: {
    color: "#FF3B30",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 220,
  },

  finalScore: {
    color: "white",
    fontSize: 24,
    textAlign: "center",
    marginTop: 20,
  },

  restartButton: {
    backgroundColor: "#00C853",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 12,
    alignSelf: "center",
    marginTop: 40,
  },

  restartText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
