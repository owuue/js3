import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  const url = 'http://localhost:3000/products';
  let service: ProductsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(ProductsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should list products', () => {
    let result: unknown[] = [];
    service.list().subscribe(data => (result = data));
    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, title: 'A' }, { id: 2, title: 'B' }]);
    expect(result.length).toBe(2);
  });

  it('should create a product via POST', () => {
    const p = { title: 'Mouse', category: 'Peripherals', price: 800, stock: 12 };
    service.create(p).subscribe();
    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(p);
    req.flush({ id: 3, ...p });
  });
});
