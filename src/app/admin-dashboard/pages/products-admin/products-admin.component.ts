import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductTableComponent } from "@dashboard/components/product-table/product-table.component";
import { ProductsService } from '@products/services/products.service';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { PaginationComponent } from "@shared/components/pagination/pagination.component";

@Component({
  selector: 'app-products-admin',
  imports: [ProductTableComponent, PaginationComponent, RouterLink],
  templateUrl: './products-admin.component.html',
  styleUrl: './products-admin.component.css'
})
export class ProductsAdminComponent {
  productsService = inject(ProductsService);
  activadesRoute = inject(ActivatedRoute)
  paginationService = inject(PaginationService)

  productsPerPage = signal(10)


  productsResource = rxResource({
    request: () => ({ page: this.paginationService.currentPage() -1,
      limit: this.productsPerPage()
    }),
    loader: ({ request }) => {
      return this.productsService.getProducts({
        offset: request.page * 9,
        limit: request.limit
        
      });
    },
  });
}

