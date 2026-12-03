import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductsService } from './products.service';

export function noBlank(control: AbstractControl): ValidationErrors | null {
  return control.value && !String(control.value).trim() ? { blank: true } : null;
}

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>{{ id ? 'Редагування товару' : 'Новий товар' }}</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <label>Назва
        <input formControlName="title" />
        @if (hasError('title', 'required')) { <small class="error">Вкажіть назву</small> }
        @if (hasError('title', 'blank')) { <small class="error">Назва не може бути порожньою</small> }
      </label>
      <label>Категорія
        <input formControlName="category" />
        @if (hasError('category', 'required')) { <small class="error">Вкажіть категорію</small> }
      </label>
      <label>Ціна, $
        <input formControlName="price" type="number" />
        @if (hasError('price', 'min')) { <small class="error">Ціна має бути не менше 1</small> }
      </label>
      <label>Кількість на складі
        <input formControlName="stock" type="number" />
        @if (hasError('stock', 'min')) { <small class="error">Кількість не може бути від'ємною</small> }
      </label>
      <button type="submit" [disabled]="form.invalid">Зберегти</button>
    </form>
    <p><a routerLink="/products">Скасувати</a></p>
  `,
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ProductsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, noBlank]],
    category: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = Number(id);
      this.service.get(this.id).subscribe(p => this.form.patchValue(p));
    }
  }

  hasError(field: string, code: string): boolean {
    const c = this.form.get(field);
    return !!c && c.touched && c.hasError(code);
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const value = this.form.getRawValue();
    const request = this.id ? this.service.update(this.id, value) : this.service.create(value);
    request.subscribe(() => this.router.navigate(['/products']));
  }
}
