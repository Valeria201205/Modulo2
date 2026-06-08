import { createReducer, on } from '@ngrx/store';
import { addItem, removeItem, voteUp, voteDown } from './items.actions';
import { Item } from './app.state';

// Reducer de items (agregar y borrar)
export const itemsReducer = createReducer(
  [] as Item[],
  on(addItem, (state, { item }) => [...state, item]),
  on(removeItem, (state, { id }) => state.filter(i => i.id !== id))
);

// Reducer de votos (voto a favor y voto negativo)
export const votesReducer = createReducer(
  {} as { [id: number]: number },
  on(voteUp, (state, { id }) => ({ ...state, [id]: (state[id] || 0) + 1 })),
  on(voteDown, (state, { id }) => ({ ...state, [id]: (state[id] || 0) - 1 }))
);