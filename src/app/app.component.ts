import { Component } from '@angular/core';
import { Product } from './cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  totalItems = 0;
  items: Product[] = []

  public onProductAddedToCart(product: Product) {
    this.items.push(product)
    this.totalItems = this.items.length;
  }

  public onCheckOutEvent() {
    this.totalItems = 0;
    this.items = []
  }
}
