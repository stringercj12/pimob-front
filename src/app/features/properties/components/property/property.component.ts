import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-property',
  imports: [],
  templateUrl: './property.component.html',
  styleUrl: './property.component.css',
})
export class PropertyComponent {
  @Input() property!: { id: number; name: string; location: string; price: number, typeOfSale: string, status: string };
}
