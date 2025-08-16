import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../cart.service';

@Component({
  selector: 'app-produto',
  templateUrl: './produto.component.html',
  styleUrls: ['./produto.component.css']
})
export class ProdutoComponent {
  @Input() product!: Product;
  @Output() productAdded: EventEmitter<Product> = new EventEmitter();

  public addToCart() {
    this.productAdded.emit(this.product)
  }
}
