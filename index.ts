import plot from "simple-ascii-chart";

const graph = plot(
  [
    [
      [1, 1],
      [2, 0],
      [3, 0],
      [4, 0],
    ],
    [
      [5, 10],
      [6, 5],
      [7, 0],
      [8, 2],
    ],
    [
      [9, 1],
      [10, 3],
      [11, 5],
      [12, 2],
    ],
  ],
  {
    width: 30,
    fillArea: true,
    color: ["ansiCyan", "ansiMagenta", "ansiWhite"],
    legend: { position: "bottom", series: ["first", "second", "third"] },
  }
);
console.log(graph);
