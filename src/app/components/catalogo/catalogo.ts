import { Component, signal, OnInit } from '@angular/core';
import { ProductCardComponent } from '../producto/producto';
import { ProductsService } from '../../services/producto.service';
import { Product } from '../../models/producto.model';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class CatalogoComponent implements OnInit {

  products = signal<Product[]>([]);

  constructor(private productsService: ProductsService) {}

  ngOnInit() {
    if (typeof window === 'undefined') return;

    this.productsService.getAll().subscribe(products => {
      this.products.set(products);
    });
  }
}