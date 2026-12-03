import { ChangeDetectionStrategy, Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product, ProductsService } from './products.service';

@Component({
  selector: 'app-product-stats',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p>Товарів: {{ items().length }}, загальна вартість: {{ total() }}$</p>`,
})
export class ProductStatsComponent {
  items = input.required<Product[]>();
  total = computed(() => this.items().reduce((sum, p) => sum + p.price * p.stock, 0));
}

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [RouterLink, NgClass, ProductStatsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>Товари</h2>
    <p><a routerLink="/products/new">Додати товар</a></p>
    <label>Категорія
      <select (change)="setCategory($any($event.target).value)">
        <option value="">Усі</option>
        @for (c of categories(); track c) { <option [value]="c">{{ c }}</option> }
      </select>
    </label>

    @if (loading()) { <p>Завантаження…</p> }
    @if (error()) { <p class="error">{{ error() }}</p> }

    <ul class="list">
      @for (p of paged(); track p.id) {
        <li>
          <a [routerLink]="['/products', p.id]">{{ p.title }}</a> — {{ p.price }}$
          <span class="badge" [ngClass]="{ low: p.stock < 6 }">на складі: {{ p.stock }}</span>
          <button type="button" (click)="remove(p)">Видалити</button>
        </li>
      } @empty {
        <li>Нічого не знайдено</li>
      }
    </ul>

    <div class="pager">
      <button type="button" (click)="page.set(page() - 1)" [disabled]="page() <= 1">Назад</button>
      <span>{{ page() }} / {{ totalPages() }}</span>
      <button type="button" (click)="page.set(page() + 1)" [disabled]="page() >= totalPages()">Далі</button>
    </div>

    @defer (on viewport) {
      <app-product-stats [items]="filtered()" />
    } @placeholder {
      <p>Статистика завантажиться при прокрутці…</p>
    }
  `,
})
export class ProductsListComponent implements OnInit {
  private service = inject(ProductsService);

  readonly pageSize = 4;
  products = signal<Product[]>([]);
  category = signal('');
  page = signal(1);
  loading = signal(false);
  error = signal('');

  categories = computed(() => [...new Set(this.products().map(p => p.category))]);
  filtered = computed(() =>
    this.category() ? this.products().filter(p => p.category === this.category()) : this.products());
  totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  paged = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.service.list().subscribe({
      next: data => { this.products.set(data); this.loading.set(false); },
      error: () => { this.error.set('Не вдалося завантажити товари. Чи запущено json-server?'); this.loading.set(false); },
    });
  }

  setCategory(c: string) { this.category.set(c); this.page.set(1); }

  remove(p: Product) {
    if (!confirm(`Видалити «${p.title}»?`)) return;
    this.service.delete(p.id!).subscribe(() => this.load());
  }
}
