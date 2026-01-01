import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
  standalone: true,
  imports: [RouterModule]
})
export class Cart {

  cartItems: any[] = [];

  constructor() {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  // ✔ Total cost calculated automatically
  get totalCost() {
    return this.cartItems.reduce((sum, item) => sum + item.cost, 0);
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  clearCart() {
    localStorage.removeItem('cart');
    this.cartItems = [];
  }
}
