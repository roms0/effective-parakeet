import { addComponent, query, removeComponent, type World } from "bitecs";
import { Draft, Stack, Stash } from "../components/components";
import { DRAFT_SIZE } from "../config";
import type { GameWorld } from "../world/init-world";

export const dealCardsFromDeck = (world: GameWorld) => {
  const restack = () => {
    const stash = query(world, [Stash]);
    for (let i = 0; i < stash.length; i++) {
      const eid = stash[i] as number;
      removeComponent(world, eid, Stash);
      addComponent(world, eid, Stack);
      Stack.position[eid] = i + 1;
    }
    for (let i = 0; i < stash.length; i++) {
      const k = Math.ceil(world.state.random() * stash.length - 1);
      const kpos = Stack.position[stash[k] as number];
      const ipos = Stack.position[stash[i] as number];
      Stack.position[stash[i] as number] = kpos as number;
      Stack.position[stash[k] as number] = ipos as number;
    }
  };

  while (true) {
    const stack = query(world, [Stack]);
    if (stack.length === 0) {
      restack();
    }
    let topmost = Infinity;
    let drafted = -1;
    for (let i = 0; i < stack.length; i++) {
      const eid = stack[i] as number;
      drafted =
        topmost > (Stack.position[eid] as number)
          ? (stack[i] as number)
          : drafted;
      topmost = Math.min(Stack.position[eid] as number, topmost);
    }
    removeComponent(world, drafted, Stack);
    addComponent(world, drafted, Draft);
    Draft.in[drafted] = true;
    const draft = query(world, [Draft]);
    if (draft.length >= DRAFT_SIZE) {
      return;
    }
  }
};
