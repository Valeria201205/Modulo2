import { createAction, props } from '@ngrx/store';
import { Item } from './app.state';

// Action 1: agregar
export const addItem = createAction('[Items] Add Item', props<{ item: Item }>());

// Action 2: borrar
export const removeItem = createAction('[Items] Remove Item', props<{ id: number }>());

// Actions para votos
export const voteUp = createAction('[Votes] Vote Up', props<{ id: number }>());
export const voteDown = createAction('[Votes] Vote Down', props<{ id: number }>());