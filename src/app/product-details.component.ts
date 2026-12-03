import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, ProductsService } from './products.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loading()) { <p>Завантаження…</p> }
    @if (error()) { <p class="error">{{ error() }}</p> }
    @if (product(); as p) {
      <h2>{{ p.title }}</h2>
      <p>Категорія: {{ p.category }}</p>
      <p>Ціна: {{ p.price }}$</p>
      <p>На складі: {{ p.stock }}</p>
      <a [routerLink]="['/products', p.id, 'edit']">Редагувати</a>
    }
    <p><a routerLink="/products">До списку</a></p>
  `,
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(ProductsService);

  product = signal<Product | null>(null);
  loading = signal(false);
  error = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading.set(true);
    this.service.get(id).subscribe({
      next: data => { this.product.set(data); this.loading.set(false); },
      error: () => { this.error.set('Не вдалося завантажити товар'); this.loading.set(false); },
    });
  }
}
