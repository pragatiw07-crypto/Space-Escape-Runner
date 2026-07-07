import { useState } from "react";

import GameScreen from "@/components/GameScreen";
import HomeScreen from "@/components/HomeScreen";

export default function Index() {
  const [gameStarted, setGameStarted] = useState(false);

  return gameStarted ? (
    <GameScreen />
  ) : (
    <HomeScreen onStart={() => setGameStarted(true)} />
  );
}
