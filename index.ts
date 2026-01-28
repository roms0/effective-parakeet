import { MAX_ROUNDS } from "./game/config";
import { initWorld } from "./game/world/init-world";
import {
  applyCardsMechanics,
  botAttacks,
  checkWinCondition,
  dealCardsFromDeck,
  pickCardsToPlay,
  rechargeConsumables,
  writeToLog,
} from "./game/systems";
import { plotCardsChart } from "./game/plot-cards-chart/build-cards-log";

const main = () => {
  const world = initWorld({ seed: 100 });
  const log: number[][] = [];
  let round = 0;
  while (!world.state.winner && round < MAX_ROUNDS) {
    rechargeConsumables(world);
    dealCardsFromDeck(world);
    pickCardsToPlay(world);
    writeToLog(world, log);
    applyCardsMechanics(world);
    botAttacks(world);
    checkWinCondition(world);
    round += 1;
  }
  const chart = plotCardsChart(log);
  console.log(world.state.winner);
  console.log(chart);
};

main();
