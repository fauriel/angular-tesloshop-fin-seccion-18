import { Component, effect, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { map } from 'rxjs';
import { ProductDetailComponent } from './product-detail/product-detail.component';

@Component({
  selector: 'app-product-admin',
  imports: [ProductDetailComponent],
  templateUrl: './product-admin.component.html',
  styleUrl: './product-admin.component.css'
})
export class ProductAdminComponent {

  activatedRoute = inject( ActivatedRoute)
  route = inject(Router)
  porductService = inject(ProductsService)


  productoId = toSignal(
    this.activatedRoute.params.pipe(
      map((params) => params['id'])
    )
  )

  productResource = rxResource({
    request: () => ({id: this.productoId()}),
    loader: ({request}) => {
      return this.porductService.getProdductById(request.id)
    }
  })

  redirecEffect = effect(() => {
    if(this.productResource.error()){
      this.route.navigate(['/admin/products'])
    }
  })

}
