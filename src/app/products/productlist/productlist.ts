import { Component, OnInit } from '@angular/core';
import { Products } from '../products';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-productlist',
  imports: [RouterLink],
  templateUrl: './productlist.html',
  styleUrl: './productlist.css',
})
export class Productlist implements OnInit {
  constructor(private store: Products) {}

  products: any[] = [];

  ngOnInit(): void {
    this.store.getAllProducts().subscribe((products) => {
      this.products = products;
    });
  }
}
