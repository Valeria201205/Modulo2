import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState, Item } from '../store/app.state';
import { voteUp, voteDown } from '../store/items.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-vote-list',
  templateUrl: './vote-list.component.html'
})
export class VoteListComponent {
  items$: Observable<Item[]>;
  votes$: Observable<{ [id: number]: number }>;

  constructor(private store: Store<AppState>) {
    this.items$ = this.store.select(state => state.items);
    this.votes$ = this.store.select(state => state.votes);
  }

  votar(id: number, tipo: 'up' | 'down') {
    // Requisito 10: voto a favor y voto negativo con Redux
    if (tipo === 'up') {
      this.store.dispatch(voteUp({ id }));
    } else {
      this.store.dispatch(voteDown({ id }));
    }
  }
}