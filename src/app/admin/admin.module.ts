import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin/admin.component';
import { ListProductsComponent } from './products/list-products/list-products.component';
import { AddProductComponent } from './products/add-product/add-product.component';
import { UpdateProductComponent } from './products/update-product/update-product.component';
import { ViewProductComponent } from './products/view-product/view-product.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListViewComponent } from './shared/list-view/list-view.component';
import { AddFormComponent } from './shared/add-form/add-form.component';
import { EditFormComponent } from './shared/edit-form/edit-form.component';
import { UploadInputComponent } from './shared/upload-input/upload-input.component';
import { CompanyComponent } from './company/company/company.component';
import { ManageGalleryComponent } from './company/manage-gallery/manage-gallery.component';
import { CategoriesComponent } from './shop/categories/categories.component';
import { CustomersComponent } from './shop/customers/customers.component';
import { OrdersComponent } from './shop/orders/orders.component';
import { PageSectionsComponent } from './company/page-sections/page-sections.component';
import { PageSettingsComponent } from './company/page-settings/page-settings.component';
import { SectionSettingsComponent } from './company/section-settings/section-settings.component';
import { AddSectionComponent } from './company/add-section/add-section.component';
import { SliderSettingsComponent } from './company/slider-settings/slider-settings.component';
import { AddCategoryComponent } from './shop/add-category/add-category.component';
import { UpdateCategoryComponent } from './shop/update-category/update-category.component';
import { ViewOrderComponent } from './shop/view-order/view-order.component';
import { AdminCartItemsComponent } from './shop/admin-cart-items/admin-cart-items.component';
import { ProductsCardListComponent } from './shop/products-card-list/products-card-list.component';
import { NavSettingsComponent } from './company/nav-settings/nav-settings.component';
import { SubCategoriesComponent } from './shop/sub-categories/sub-categories.component';
import { BrandsComponent } from './shop/brands/brands.component';
import { BrandComponent } from './shop/brand/brand.component';
import { AddBrandComponent } from './shop/add-brand/add-brand.component';
import { ImageLinkManagerComponent } from './company/image-link-manager/image-link-manager.component';
import { CategoryPickerComponent } from './products/category-picker/category-picker.component';
import { CatergoryDropDownComponent } from './company/catergory-drop-down/catergory-drop-down.component';
import { CategoryManagerComponent } from './categories/category-manager/category-manager.component';
import { AdminHeaderComponent } from './shared/admin-header/admin-header.component';
import { AdminSidebarComponent } from './shared/admin-sidebar/admin-sidebar.component';
import { AdminLayoutComponent } from './shared/admin-layout/admin-layout.component';

@NgModule({
  imports: [CommonModule, RouterModule, AdminRoutingModule, ReactiveFormsModule, FormsModule],
  declarations: [
    AdminComponent,
    ListProductsComponent,
    AddProductComponent,
    UpdateProductComponent,
    ViewProductComponent,
    DashboardComponent,
    ListViewComponent,
    AddFormComponent,
    EditFormComponent,
    UploadInputComponent,
    CompanyComponent,
    ManageGalleryComponent,
    CategoriesComponent,
    CustomersComponent,
    OrdersComponent,
    PageSectionsComponent,
    PageSettingsComponent,
    SectionSettingsComponent,
    AddSectionComponent,
    SliderSettingsComponent,
    AddCategoryComponent,
    UpdateCategoryComponent,
    ViewOrderComponent,
    AdminCartItemsComponent,
    ProductsCardListComponent,
    NavSettingsComponent,
    SubCategoriesComponent,
    BrandsComponent,
    BrandComponent,
    AddBrandComponent,
    ImageLinkManagerComponent,
    CategoryPickerComponent,
    CatergoryDropDownComponent,
    CategoryManagerComponent,
    AdminHeaderComponent,
    AdminSidebarComponent,
    AdminLayoutComponent
  ],
})
export class AdminModule {}
