import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../services/product/productservice';



@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Products implements OnInit {

  isSidePanelVisible!: boolean;

  productObj: any = {
    productId: 0,
    productSku: '',
    productName: '',
    productPrice: 0,
    productShortName: '',
    productDescription: '',
    createDate: new Date(),
    deliveryTimeSpan: '',
    categoryId: 0,
    categoryName: '',
    productImageUrl: ''
  };

  categoryList: any[] = [];
  productsList: any[] = [];;

  constructor(private productSrc: ProductService) { }

  ngOnInit(): void {
    this.getProducts();
    this.getAllCategory();
  }

  getProducts() {
    this.productSrc.getProducts().subscribe((res: any) => {
      this.productsList = res.data;
    });
  }


  getAllCategory() {
    this.productSrc.getCategory().subscribe((res: any) => {
      this.categoryList = res.data;
    });
  }

  onSave() {
    this.productSrc.saveProduct(this.productObj).subscribe((res: any) => {
      debugger;
      if (res.result) {
        alert("Product Created");
        this.getProducts();
      } else {
        alert(res.message)
      }
    });

  }



  panelHide() {
    this.isSidePanelVisible = false;

  }

  panelVisible() {
    this.isSidePanelVisible = true;

  }
}
