import { Routes } from '@angular/router';
import { First } from './first/first';
import { Second } from './second/second';
import { NotFound } from './not-found/not-found';
import { Contact } from './contact/contact';
import { Productlist } from './products/productlist/productlist';
import { Productdetails } from './products/productdetails/productdetails';

export const routes: Routes = [
  { path: '', component: First },
  { path: 'first', component: First },
  { path: 'second', component: Second },
  { path: 'contact', component: Contact },
  { path: 'products', component: Productlist },
  { path: 'products/:id', component: Productdetails },
  { path: '**', component: NotFound },
];
