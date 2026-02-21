import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { Product } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {

    constructor(private http: HttpClient) { }

    getAll(): Observable<Product[]> {

        if (typeof window === 'undefined') {
            return of([]);
        }

        return this.http.get('/productos.xml', { responseType: 'text' })
            .pipe(
                map(xml => this.parseProductsXml(xml))
            );
    }

    private parseProductsXml(xmlText: string): Product[] {
        const parser = new DOMParser();
        const doc = parser.parseFromString(xmlText, 'application/xml');

        const productNodes = Array.from(doc.querySelectorAll('product'));

        console.log('Productos encontrados:', productNodes.length);

        return productNodes.map(p => ({
            id: Number(p.querySelector('id')?.textContent ?? 0),
            name: p.querySelector('name')?.textContent ?? '',
            price: Number(p.querySelector('price')?.textContent ?? 0),
            imageUrl: p.querySelector('imageUrl')?.textContent ?? '',
            category: p.querySelector('category')?.textContent ?? '',
            description: p.querySelector('description')?.textContent ?? '',
            inStock: p.querySelector('inStock')?.textContent === 'true'
        }));
    }
}