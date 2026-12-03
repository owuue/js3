import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductFormComponent } from './product-form.component';

describe('ProductFormComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('is invalid when empty and valid when filled', () => {
    const form = TestBed.createComponent(ProductFormComponent).componentInstance.form;
    expect(form.invalid).toBe(true);
    form.setValue({ title: 'Keyboard', category: 'Peripherals', price: 1200, stock: 5 });
    expect(form.valid).toBe(true);
  });

  it('rejects a blank title', () => {
    const form = TestBed.createComponent(ProductFormComponent).componentInstance.form;
    form.controls.title.setValue('   ');
    expect(form.controls.title.hasError('blank')).toBe(true);
  });
});
