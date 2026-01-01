import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cart } from './pages/cart/cart';
import { Compare } from './pages/compare/compare';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'cart', component: Cart },
  { path: 'compare', component: Compare },
];

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)]
};
