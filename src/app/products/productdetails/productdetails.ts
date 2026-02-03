import { Component, OnInit } from '@angular/core';
import { Products } from '../products';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  imports: [],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails implements OnInit {
  product: any = {};

  constructor(
    private store: Products,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const id = params.get('id');
      if (id) {
        this.store.getProduct(parseInt(id, 10)).subscribe((product) => (this.product = product));
      }
    });
  }
}
