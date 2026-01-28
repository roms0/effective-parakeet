import { addComponent, addComponents, addEntity, type World } from "bitecs";
import { Attack, Cost, Defence, Stash, Title } from "./components";

export const createFireballCard = (world: World) => {
  const card = addEntity(world);
  addComponents(world, card, Stash, Attack, Cost, Title);
  Stash.in[card] = true;
  Attack.value[card] = 6;
  Cost.value[card] = 1;
  Title.value[card] = 0;
};

export const createFrostshieldCard = (world: World) => {
  const card = addEntity(world);
  addComponents(world, card, Stash, Defence, Cost, Title);
  Stash.in[card] = true;
  Defence.value[card] = 4;
  Cost.value[card] = 1;
  Title.value[card] = 1;
};
