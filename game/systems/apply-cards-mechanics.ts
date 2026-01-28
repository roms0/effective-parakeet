import { hasComponent, query, type World } from "bitecs";
import {
  Attack,
  Cost,
  Defence,
  Hits,
  Mana,
  Pick,
  Shield,
  Target,
} from "../components/components";

export const applyCardsMechanics = (world: World) => {
  const picked = query(world, [Pick, Cost]);
  const bot = query(world, [Hits, Target]).at(0) as number;
  const human = query(world, [Hits, Shield, Mana]).at(0) as number;
  for (let i = 0; i < picked.length; i++) {
    const card = picked[i] as number;
    const mana = Mana.value[human] as number;
    const cost = Cost.value[card] as number;
    Mana.value[human] = mana - cost;
    if (hasComponent(world, card, Attack)) {
      const hits = Hits.value[bot] as number;
      const attack = Attack.value[card] as number;
      Hits.value[bot] = hits - attack;
    }
    if (hasComponent(world, card, Defence)) {
      const defence = Defence.value[card] as number;
      const shield = Shield.value[human] as number;
      Shield.value[human] = shield + defence;
    }
  }
};
