import { query, type World } from "bitecs";
import { Hits, Shield } from "../components/components";
import { BOT_DAMAGE } from "../config";

export const botAttacks = (world: World) => {
  const human = query(world, [Hits, Shield]).at(0) as number;
  const hits = Hits.value[human] as number;
  const shield = Shield.value[human] as number;
  const damage = BOT_DAMAGE - shield;
  Hits.value[human] = hits - damage;
};
