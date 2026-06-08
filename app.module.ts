import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { ItemsComponent } from './items/items.component';
import { ItemFormComponent } from './items/item-form/item-form.component';
import { VoteListComponent } from './vote-list/vote-list.component';
import { itemsReducer, votesReducer } from './store/items.reducer';

// Requisito 2: rutas con redirect y component
const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'items', component: ItemsComponent },
  { path: 'votes', component: VoteListComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ItemsComponent,
    ItemFormComponent,
    VoteListComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ items: itemsReducer, votes: votesReducer })
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}