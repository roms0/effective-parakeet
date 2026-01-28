import {
  addComponent,
  hasComponent,
  query,
  removeComponent,
  type World,
} from "bitecs";
import { Draft, Mana, Pick, Shield, Stash } from "../components/components";

export const rechargeConsumables = (world: World) => {
  const human = query(world, [Shield, Mana]).at(0) as number;
  Shield.value[human] = 0;
  Mana.value[human] = Mana.pool[human] as number;

  for (const card of query(world, [Draft])) {
    if (hasComponent(world, card, Pick)) {
      removeComponent(world, card, Pick);
    }
    removeComponent(world, card, Draft);
    addComponent(world, card, Stash);
    Stash.in[card] = true;
  }
};
