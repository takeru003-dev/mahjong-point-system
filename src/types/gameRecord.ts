export interface GameRecord {
  id: string;
  date: string; // ISO string
  players: { name: string; score: number; rank: number }[];
}
