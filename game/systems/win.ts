import { query, type World } from "bitecs";
import { Hero, Hits, Target } from "../components";
import { state } from "../state";

export const win = (world: World) => {
  const hero = query(world, [Hero]).at(0) as number;
  const target = query(world, [Target]).at(0) as number;
  const isTargetWon = (Hits.value[hero] as number) <= 0;
  const isHeroWon = (Hits.value[target] as number) <= 0;
  if (isTargetWon && isHeroWon) {
    state.winner = "draw";
    return;
  }
  if (isTargetWon) {
    state.winner = "target";
  }
  if (isHeroWon) {
    state.winner = "hero";
  }
};
