import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CollectionItemCard } from "./core/components/collection-item-card/collection-item-card";
import { CollectionItems } from './core/models/collection-items';

@Component({
  selector: 'app-root',
  imports: [CollectionItemCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  coin!: CollectionItems;
  linux!: CollectionItems;

  constructor() {
    this.coin = new CollectionItems();
    this.coin.name = 'Linux Kernel';
    this.coin.rarity = 'Landed';
    this.coin.description = 'A legendary sword of unmatched sharpness and history.';
    this.coin.price = 170;
    this.coin.image = 'img/placeholder.png';

    this.linux = new CollectionItems();
  }
}
