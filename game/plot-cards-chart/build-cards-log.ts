import { plot, type MultiLine } from "simple-ascii-chart";

export function plotCardsChart(records: number[][]): string {
  const multiple: MultiLine = [[], []];
  for (let i = 0; i < records.length; i++) {
    let fireball = records[i]?.[0] || 0;
    let frostshield = records[i]?.[1] || 0;
    multiple[0]?.push([i + 1, fireball]);
    multiple[1]?.push([i + 1, frostshield]);
  }
  return plot(multiple, {
    fillArea: false,
    color: ["ansiRed", "ansiCyan"],
    width: 20,
    height: 5,
    legend: {
      series: ["fireballs", "frostshields"],
    },
  });
}
