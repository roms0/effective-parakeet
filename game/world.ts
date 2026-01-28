import { createWorld } from "bitecs";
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
} from "./components";
import { draft } from "./systems/draft";
import { manage_draft } from "./systems/manage-draft";
import { createFireballCard, createFrostshieldCard } from "./cards";
import { createBot, createHero } from "./agents";
import { card_effects } from "./systems/card-effects";
import { reload } from "./systems/reload";
import { bot_attack } from "./systems/bot-attack";
import { track } from "./systems/track";
import { win } from "./systems/win";
import { state } from "./state";
import { MAX_ROUNDS } from "./config";

const world = createWorld({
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

createHero(world);
createBot(world);

for (let i = 0; i < 15; i++) {
  createFireballCard(world);
}

for (let i = 0; i < 10; i++) {
  createFrostshieldCard(world);
}

const main = () => {
  let rounds = MAX_ROUNDS;
  while (!state.winner && rounds > 0) {
    reload(world);
    draft(world);
    manage_draft(world);
    card_effects(world);
    bot_attack(world);
    win(world);
    rounds -= 1;
  }
  console.log(state.winner);
};

main();
