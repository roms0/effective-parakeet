import { addComponent, addComponents, addEntity, type World } from "bitecs";
import { Attack, Cost, Defence, Stash, Title } from "../components/components";
import {
  FIREBALL_CARDS,
  FIREBALL_COST,
  FIREBALL_STRENGTH,
  FROSTSHIELD_CARDS,
  FROSTSHIELD_COST,
  FROSTSHIELD_STRENGTH,
} from "../config";

const addFireballCard = (world: World) => {
  const card = addEntity(world);
  addComponents(world, card, Stash, Attack, Cost, Title);
  Stash.in[card] = true;
  Attack.value[card] = FIREBALL_STRENGTH;
  Cost.value[card] = FIREBALL_COST;
  Title.value[card] = 0;
};

const addFrostshieldCard = (world: World) => {
  const card = addEntity(world);
  addComponents(world, card, Stash, Defence, Cost, Title);
  Stash.in[card] = true;
  Defence.value[card] = FROSTSHIELD_STRENGTH;
  Cost.value[card] = FROSTSHIELD_COST;
  Title.value[card] = 1;
};

export const initFireballCards = (world: World) => {
  for (let i = 0; i < FIREBALL_CARDS; i++) {
    addFireballCard(world);
  }
};

export const initFrostshieldCard = (world: World) => {
  for (let i = 0; i < FROSTSHIELD_CARDS; i++) {
    addFrostshieldCard(world);
  }
};
