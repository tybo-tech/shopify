import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { NavItemComponent } from './shared/nav-item/nav-item.component';
import { Hero1Component } from './hero/hero1/hero1.component';
import { IndexComponent } from './index/index.component';
import { NavComponent } from './shared/nav/nav.component';
import { LogoComponent } from './shared/logo/logo.component';
import { ShopComponent } from './shop/shop/shop.component';
import { CardComponent } from './shared/card/card.component';
import { ProductComponent } from './shop/product/product.component';
import { CartQtyComponent } from './shared/cart-qty/cart-qty.component';
import { DropDownComponent } from './shared/drop-down/drop-down.component';
import { CartComponent } from './shop/cart/cart.component';
import { CartItemComponent } from './shared/cart-item/cart-item.component';
import { CartModalComponent } from './shared/cart-modal/cart-modal.component';
import { CheckoutComponent } from './shop/checkout/checkout.component';
import { RadioButtonComponent } from './shared/radio-button/radio-button.component';
import { CheckoutFormComponent } from './shared/checkout-form/checkout-form.component';
import { OrderSummaryComponent } from './shared/order-summary/order-summary.component';
import { AddressComponent } from './shared/address/address.component';
import { PaymentFormsComponent } from './shop/payment-forms/payment-forms.component';
import { LoaderComponent } from './shared/loader/loader.component';
import { OrderSuccessComponent } from './shop/order-success/order-success.component';
import { LoginComponent } from './accounts/login/login.component';
import { CreatePasswordComponent } from './accounts/create-password/create-password.component';
import { ForgotPasswordComponent } from './accounts/forgot-password/forgot-password.component';
import { SignUpComponent } from './accounts/login/sign-up/sign-up.component';
import { HeroSliderComponent } from './hero/hero-slider/hero-slider.component';
import { FeatureIntro1Component } from './feature/feature-intro1/feature-intro1.component';
import { FeaturedProductsComponent } from './feature/featured-products/featured-products.component';
import { GalleryComponent } from './feature/gallery/gallery.component';
import { PageComponent } from './shared/page/page.component';
import { PageRenderComponent } from './shared/page-render/page-render.component';
import { FooterComponent } from './shared/footer/footer.component';
import { FooterLinksComponent } from './shared/footer-links/footer-links.component';
import { FeatureCardsComponent } from './shared/feature-cards/feature-cards.component';
import { ButtonComponent } from './shared/button/button.component';
import { SectionH2Component } from './shared/section-h2/section-h2.component';
import { SectionPComponent } from './shared/section-p/section-p.component';
import { CenterHeroComponent } from './feature/center-hero/center-hero.component';
import { SectionImgComponent } from './shared/section-img/section-img.component';
import { ContactUsComponent } from './contact/contact-us/contact-us.component';
import { FeaturedCategoriesComponent } from './shop/featured-categories/featured-categories.component';
import { ShopByCategoryComponent } from './shop/shop-by-category/shop-by-category.component';
import { AllCategoriesComponent } from './shop/all-categories/all-categories.component';
import { ImageCardComponent } from './shared/image-card/image-card.component';
import { TwoSideHeroComponent } from './feature/two-side-hero/two-side-hero.component';
import { SectionH1Component } from './feature/section-h1/section-h1.component';
import { JoinAsOwnerComponent } from './feature/join-as-owner/join-as-owner.component';
import { ProfileComponent } from './accounts/profile/profile.component';
import { EditProfileComponent } from './accounts/edit-profile/edit-profile.component';
import { PopupComponent } from '../popup/popup.component';
import { ListViewHomeComponent } from '../admin/shared/list-view/list-view-home.component';
import { CustomerOrdersComponent } from './accounts/customer-orders/customer-orders.component';
import { EmptyStateComponent } from './accounts/empty-state/empty-state.component';
import { TrackOrderComponent } from './accounts/track-order/track-order.component';
import { ShopNavComponent } from './navs/shop-nav/shop-nav.component';
import { ShoppingHeroComponent } from './feature/shopping-hero/shopping-hero.component';
import { ShoppingBrandsComponent } from './feature/shopping-brands/shopping-brands.component';
import { ShoppingGroup1Component } from './feature/shopping-group1/shopping-group1.component';
import { ShoppingGroup2Component } from './feature/shopping-group2/shopping-group2.component';
import { ShoppingBrandsImagesComponent } from './feature/shopping-brands-images/shopping-brands-images.component';
import { SliderComponent } from './feature/slider/slider.component';
import { CollectionsComponent } from './feature/collections/collections.component';
import { CollectionGroupComponent } from './feature/collection-group/collection-group.component';
import { RelatedProductsComponent } from './shop/related-products/related-products.component';
import { ProductCardComponent } from './shop/product-card/product-card.component';
import { ContactSuccessComponent } from './contact-success/contact-success.component';
import { AboutUsDetailsComponent } from './feature/about-us-details/about-us-details.component';
import { FeaturedCategoriesBettaComponent } from './shop/featured-categories-betta/featured-categories-betta.component';
import { StripComponent } from './shop/strip/strip.component';
import { BenefitsComponent } from './feature/benefits/benefits.component';

@NgModule({
  imports: [CommonModule, HomeRoutingModule, ReactiveFormsModule, FormsModule],
  declarations: [
    HomeComponent,
    NotFoundComponent,
    NavComponent,
    LogoComponent,
    NavItemComponent,
    Hero1Component,
    IndexComponent,
    ShopComponent,
    CardComponent,
    ProductComponent,
    CartQtyComponent,
    DropDownComponent,
    CartComponent,
    CartItemComponent,
    CartModalComponent,
    CheckoutComponent,
    RadioButtonComponent,
    CheckoutFormComponent,
    OrderSummaryComponent,
    AddressComponent,
    PaymentFormsComponent,
    LoaderComponent,
    OrderSuccessComponent,
    LoginComponent,
    CreatePasswordComponent,
    ForgotPasswordComponent,
    SignUpComponent,
    HeroSliderComponent,
    FeatureIntro1Component,
    FeaturedProductsComponent,
    GalleryComponent,
    PageComponent,
    PageRenderComponent,
    FooterComponent,
    FooterLinksComponent,
    FeatureCardsComponent,
    ButtonComponent,
    SectionH2Component,
    SectionPComponent,
    CenterHeroComponent,
    SectionImgComponent,
    ContactUsComponent,
    FeaturedCategoriesComponent,
    ShopByCategoryComponent,
    AllCategoriesComponent,
    ImageCardComponent,
    TwoSideHeroComponent,
    SectionH1Component,
    JoinAsOwnerComponent,
    ProfileComponent,
    EditProfileComponent,
    PopupComponent,
    ListViewHomeComponent,
    CustomerOrdersComponent,
    EmptyStateComponent,
    TrackOrderComponent,
    ShopNavComponent,
    ShoppingHeroComponent,
    ShoppingBrandsComponent,
    ShoppingGroup1Component,
    ShoppingGroup2Component,
    ShoppingBrandsImagesComponent,
    SliderComponent,
    CollectionsComponent,
    CollectionGroupComponent,
    RelatedProductsComponent,
    ProductCardComponent,
    ContactSuccessComponent,
    AboutUsDetailsComponent,
    FeaturedCategoriesBettaComponent,
    StripComponent,
    BenefitsComponent,
  ],
})
export class HomeModule {}
