import { prng } from "../pseudo-random-generator";

export class State {
  random: () => number;
  winner: null | string = null;
  constructor(seed: number) {
    this.random = prng(seed);
  }
}
