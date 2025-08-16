import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../cart.service';

@Component({
  selector: 'app-loja',
  templateUrl: './loja.component.html',
  styleUrls: ['./loja.component.css']
})
export class LojaComponent {
  @Output() productAddedToCart: EventEmitter<Product> = new EventEmitter();

  products: Product[] = [
      { id: 1, name: 'Notebook' },
      { id: 2, name: 'Mouse' },
      { id: 3, name: 'Teclado' },
    ];

    public onProductAdded(product: Product) {
      this.productAddedToCart.emit(product)
    }
}
