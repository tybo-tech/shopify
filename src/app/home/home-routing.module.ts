import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { IndexComponent } from './index/index.component';
import { ShopComponent } from './shop/shop/shop.component';
import { ProductComponent } from './shop/product/product.component';
import { CheckoutComponent } from './shop/checkout/checkout.component';
import { ORDER_CANCEL, ORDER_SUCESS, TOKEN } from 'src/settings';
import { OrderSuccessComponent } from './shop/order-success/order-success.component';
import { CreatePasswordComponent } from './accounts/create-password/create-password.component';
import { ForgotPasswordComponent } from './accounts/forgot-password/forgot-password.component';
import { LoginComponent } from './accounts/login/login.component';
import { SignUpComponent } from './accounts/login/sign-up/sign-up.component';
import { PageComponent } from './shared/page/page.component';
import { ProfileComponent } from './accounts/profile/profile.component';
import { EditProfileComponent } from './accounts/edit-profile/edit-profile.component';
import { TrackOrderComponent } from './accounts/track-order/track-order.component';
import { CollectionsComponent } from './feature/collections/collections.component';
import { ContactSuccessComponent } from './contact-success/contact-success.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      {
        path: '',
        component: IndexComponent,
      },
      {
        path: 'shop',
        component: ShopComponent,
      },
      {
        path: 'collections',
        component: CollectionsComponent,
      },
      {
        path: 'collections/:id',
        component: CollectionsComponent,
      },
      {
        path: 'collections/:id/:id2',
        component: CollectionsComponent,
      },
      {
        path: 'shop/:category',
        component: ShopComponent,
      },
      {
        path: 'home/:pageId',
        component: PageComponent,
      },
      {
        path: 'home/:pageId/:dataId',
        component: PageComponent,
      },
      {
        path: 'home/:pageId/:dataId/:dataId2',
        component: PageComponent,
      },
      {
        path: `${ORDER_CANCEL}/:orderId`,
        component: CheckoutComponent,
      },
      {
        path: `${ORDER_SUCESS}/:orderId`,
        component: OrderSuccessComponent,
      },
      {
        path: `track/:orderId`,
        component: TrackOrderComponent,
      },
      {
        path: 'checkout',
        component: CheckoutComponent,
      },
      {
        path: 'product/:id',
        component: ProductComponent,
      },

      //Accounts

      { path: 'login', component: LoginComponent },
      { path: 'message-sent', component: ContactSuccessComponent },
      { path: 'edit-profile', component: EditProfileComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: `${TOKEN}/:userId`, component: CreatePasswordComponent },
      { path: 'sign-up', component: SignUpComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
