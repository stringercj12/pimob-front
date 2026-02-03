import { Component, signal } from '@angular/core';
import { PropertyComponent } from "./components/property/property.component";

@Component({
  selector: 'app-properties',
  imports: [PropertyComponent],
  templateUrl: './properties.component.html',
  styleUrl: './properties.component.css',
})
export class PropertiesComponent {

  properties = signal<any[]>([]);

  createProperty() {
    this.properties.set([
      { id: 1, name: 'Apartamento Centro', location: 'São Paulo, SP', price: 350000, typeOfSale: 'Venda', status: 'Disponível' },
      { id: 2, name: 'Casa Jardim', location: 'Rio de Janeiro, RJ', price: 550000, typeOfSale: 'Aluguel', status: 'Ocupado' },
      { id: 3, name: 'Cobertura Luxo', location: 'Belo Horizonte, MG', price: 1200000, typeOfSale: 'Temporada', status: 'Disponível' },
      { id: 4, name: 'Apartamento Perto do Shopping', location: 'Curitiba, PR', price: 450000, typeOfSale: 'Venda', status: 'Reservado' },
      { id: 5, name: 'Apartamento Moderno', location: 'Porto Alegre, RS', price: 600000, typeOfSale: 'Venda', status: 'Em negociação' },
    ])
    alert('Criar nova propriedade');
  }
}
