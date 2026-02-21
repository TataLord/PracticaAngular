import { Component, Input } from '@angular/core';
import { Product } from '../../models/producto.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class ProductCardComponent {
  @Input ({required: true}) product!: Product;
}
