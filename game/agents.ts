import { addComponent, addComponents, addEntity, type World } from "bitecs";
import { Hero, Hits, Mana, Shield, Target } from "./components";
import { MANAPOOL } from "./config";

export const createHero = (world: World) => {
  const eid = addEntity(world);
  addComponents(world, eid, Hits, Mana, Shield, Hero);
  Hits.pool[eid] = 30;
  Hits.value[eid] = 30;
  Mana.pool[eid] = MANAPOOL;
  Mana.value[eid] = MANAPOOL;
  Shield.value[eid] = 0;
  Hero.isHero[eid] = true;
};

export const createBot = (world: World) => {
  const eid = addEntity(world);
  addComponents(world, eid, Hits, Target);
  Hits.pool[eid] = 50;
  Hits.value[eid] = 50;
  Target.isTarget[eid] = true;
};
