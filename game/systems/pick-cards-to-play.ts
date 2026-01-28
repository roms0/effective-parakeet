import { addComponent, Or, query, type World } from "bitecs";
import {
  Attack,
  Cost,
  Defence,
  Draft,
  Mana,
  Pick,
} from "../components/components";

export const pickCardsToPlay = (world: World) => {
  const drafted = query(world, [Draft, Cost, Or(Defence, Attack)]);
  const human = query(world, [Mana]);

  let availableMana = Mana.value[human.at(0) as number] as number;

  // prefer attack
  for (const card of drafted) {
    const isAttack = Attack.value[card];
    const cost = Cost.value[card] as number;
    if (isAttack && availableMana >= cost) {
      availableMana -= cost;
      addComponent(world, card, Pick);
      Pick.picked[card] = true;
    }
  }

  // use remains on defence
  for (const card of drafted) {
    const isDefence = Defence.value[card];
    const cost = Cost.value[card] as number;
    if (isDefence && availableMana >= cost) {
      availableMana -= cost;
      addComponent(world, card, Pick);
      Pick.picked[card] = true;
    }
  }
};
