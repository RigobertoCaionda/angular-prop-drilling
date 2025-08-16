import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-resumo-carrinho',
  templateUrl: './resumo-carrinho.component.html',
  styleUrls: ['./resumo-carrinho.component.css']
})
export class ResumoCarrinhoComponent {
  @Input() total = 0;
  @Output() checkOutEvent: EventEmitter<any> = new EventEmitter();
  
    checkout() {
      alert('Indo para checkout...');
      this.checkOutEvent.emit()
    }
}
