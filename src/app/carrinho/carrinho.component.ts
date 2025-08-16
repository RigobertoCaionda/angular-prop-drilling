import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../cart.service';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css']
})
export class CarrinhoComponent {
  @Input() items: Product[] = [];
  @Output() checkOutEvent: EventEmitter<any> = new EventEmitter();

  public onCheckOutEvent() {
    this.checkOutEvent.emit()
  }
}
