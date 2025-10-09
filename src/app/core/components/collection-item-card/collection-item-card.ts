import { Component, input } from '@angular/core';
import { CollectionItems } from '../../models/collection-items';

@Component({
  selector: 'app-collection-item-card',
  imports: [],
  templateUrl: './collection-item-card.html',
  styleUrl: './collection-item-card.css'
})
export class CollectionItemCard {

  item = input.required<CollectionItems>();

}
