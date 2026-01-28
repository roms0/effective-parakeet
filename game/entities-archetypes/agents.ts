import { addComponent, addComponents, addEntity, type World } from "bitecs";
import { Hero, Hits, Mana, Shield, Target } from "../components/components";
import { BOT_HIT_POOL, HIT_POOL, MANA_POOL } from "../config";

export const initHero = (world: World) => {
  const eid = addEntity(world);
  addComponents(world, eid, Hits, Mana, Shield, Hero);
  Hits.pool[eid] = HIT_POOL;
  Hits.value[eid] = HIT_POOL;
  Mana.pool[eid] = MANA_POOL;
  Mana.value[eid] = MANA_POOL;
  Shield.value[eid] = 0;
  Hero.isHero[eid] = true;
};

export const initBot = (world: World) => {
  const eid = addEntity(world);
  addComponents(world, eid, Hits, Target);
  Hits.pool[eid] = BOT_HIT_POOL;
  Hits.value[eid] = BOT_HIT_POOL;
  Target.isTarget[eid] = true;
};
