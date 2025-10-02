import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CollectionItemCard } from "./core/components/collection-item-card/collection-item-card";

@Component({
  selector: 'app-root',
  imports: [CollectionItemCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'COLLECTION-MANAGER-ui';
}
