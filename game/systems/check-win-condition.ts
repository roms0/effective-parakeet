import { query, type World } from "bitecs";
import { Hero, Hits, Target } from "../components/components";
import type { GameWorld } from "../world/init-world";

export const checkWinCondition = (world: GameWorld) => {
  const hero = query(world, [Hero]).at(0) as number;
  const target = query(world, [Target]).at(0) as number;
  const isTargetWon = (Hits.value[hero] as number) <= 0;
  const isHeroWon = (Hits.value[target] as number) <= 0;
  if (isTargetWon && isHeroWon) {
    world.state.winner = "draw";
    return;
  }
  if (isTargetWon) {
    world.state.winner = "target";
  }
  if (isHeroWon) {
    world.state.winner = "hero";
  }
};
