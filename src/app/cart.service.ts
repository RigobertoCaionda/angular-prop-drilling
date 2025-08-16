import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() { }
}
