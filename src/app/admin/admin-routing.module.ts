import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { ListProductsComponent } from './products/list-products/list-products.component';
import { AddProductComponent } from './products/add-product/add-product.component';
import { UpdateProductComponent } from './products/update-product/update-product.component';
import { CompanyComponent } from './company/company/company.component';
import { ManageGalleryComponent } from './company/manage-gallery/manage-gallery.component';
import { CategoriesComponent } from './shop/categories/categories.component';
import { OrdersComponent } from './shop/orders/orders.component';
import { CustomersComponent } from './shop/customers/customers.component';
import { PageSettingsComponent } from './company/page-settings/page-settings.component';
import { AddCategoryComponent } from './shop/add-category/add-category.component';
import { UpdateCategoryComponent } from './shop/update-category/update-category.component';
import { ViewOrderComponent } from './shop/view-order/view-order.component';
import { BrandsComponent } from './shop/brands/brands.component';
import { BrandComponent } from './shop/brand/brand.component';
import { AddBrandComponent } from './shop/add-brand/add-brand.component';
import { CategoryManagerComponent } from './categories/category-manager/category-manager.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AdminLayoutComponent } from './shared/admin-layout/admin-layout.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'products', component: ListProductsComponent },
      { path: 'manage-categories', component: CategoryManagerComponent },
      { path: 'add-product', component: AddProductComponent },
      { path: 'add-brand', component: AddBrandComponent },
      { path: 'settings', component: CompanyComponent },
      { path: 'update-product/:id', component: UpdateProductComponent },
      { path: 'manage-gallery', component: ManageGalleryComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'brands', component: BrandsComponent },
      { path: 'update-brand/:id', component: BrandComponent },
      { path: 'add-category', component: AddCategoryComponent },
      { path: 'update-category/:id', component: UpdateCategoryComponent },
      { path: 'orders', component: OrdersComponent },
      { path: 'customers', component: CustomersComponent },
      { path: 'page-settings/:pageId', component: PageSettingsComponent },
      { path: 'order/:orderId', component: ViewOrderComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
