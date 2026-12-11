export type Level = {
  name: string;
  difficulty: number;
  par: number;
  rows: string[];
};

export const LEVELS: Level[] = [
  {
    name: "Rozgrzewka",
    difficulty: 1,
    par: 15,
    rows: [
      "###########",
      "#S..#.....#",
      "###.#.#.#.#",
      "#.#.#.#...#",
      "#.#.#.###.#",
      "#...#.#...#",
      "#.###.#.###",
      "#.....#..E#",
      "###########",
    ],
  },
];

