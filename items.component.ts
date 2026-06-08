import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState, Item } from '../store/app.state';
import { addItem, removeItem } from '../store/items.actions';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-items',
  templateUrl: './items.component.html'
})
export class ItemsComponent {
  items$: Observable<Item[]>;
  nextId = 1;

  constructor(private store: Store<AppState>) {
    this.items$ = this.store.select(state => state.items);
  }

  // Requisito 6: recibe el evento emitido por el hijo
  onItemCreado(data: { name: string; description: string }) {
    const item: Item = { id: this.nextId++, ...data };
    this.store.dispatch(addItem({ item }));
  }

  eliminar(id: number) {
    this.store.dispatch(removeItem({ id }));
  }
}