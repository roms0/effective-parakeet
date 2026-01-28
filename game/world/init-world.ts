import {
  createWorld,
  type InternalWorld,
  type World,
  type WorldContext,
} from "bitecs";
import {
  Stack,
  Stash,
  Draft,
  Shield,
  Attack,
  Cost,
  Title,
  Pick,
  Target,
} from "../components/components";
import {
  initFireballCards,
  initFrostshieldCard,
} from "../entities-archetypes/cards";
import { initBot, initHero } from "../entities-archetypes/agents";
import { State } from "./state";

export type GameWorld = World & { state: State };

export function initWorld({ seed }: { seed: number }) {
  const world = createWorld({
    state: new State(seed),
    components: {
      Stack,
      Stash,
      Draft,
      Shield,
      Attack,
      Cost,
      Title,
      Pick,
      Target,
    },
  });

  initHero(world);
  initBot(world);

  initFireballCards(world);
  initFrostshieldCard(world);

  return world as GameWorld;
}
