export interface Item {
  id: number;
  name: string;
  description: string;
}

export interface AppState {
  items: Item[];
  votes: { [id: number]: number };
}