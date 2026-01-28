import { hasComponent, query, type World } from "bitecs";
import { Attack, Defence, Draft, Pick, Title, titles } from "../components";

export const track = (world: World, data: number[][]) => {
  let attacks = 0;
  let defences = 0;
  // for (const card of query(world, [Draft])) {
  //   console.log(card, " ", titles[Title.value[card] as number]);
  // }
  for (const card of query(world, [Pick])) {
    if (hasComponent(world, card, Attack)) {
      attacks += 1;
    }
    if (hasComponent(world, card, Defence)) {
      defences += 1;
    }
  }
  data.push([attacks, defences]);
};
