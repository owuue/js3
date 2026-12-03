import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Каталог товарів</h1>
    <p>Навчальний SPA на Angular: standalone-компоненти, signals, маршрутизація, Reactive Forms, HttpClient.</p>
    <a routerLink="/products">Перейти до списку товарів</a>
  `,
})
export class HomeComponent {}
