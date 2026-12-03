import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { ProductsListComponent } from './products-list.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsListComponent },
  { path: 'products/new', loadComponent: () => import('./product-form.component').then(m => m.ProductFormComponent) },
  { path: 'products/:id', loadComponent: () => import('./product-details.component').then(m => m.ProductDetailsComponent) },
  { path: 'products/:id/edit', loadComponent: () => import('./product-form.component').then(m => m.ProductFormComponent) },
  { path: '**', redirectTo: '' },
];
