// src/app/login.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { CartHelper } from 'src/classes/CartHelper';
import { Companies } from 'src/schema';
import { UxModel } from 'src/utils.models';
@Injectable({
  providedIn: 'root',
})
export class UxService {
  private uxSub = new BehaviorSubject<UxModel>({});
  $ux = this.uxSub.asObservable();
  constructor(private router: Router) {}

  load() {
    this.updateState({ ...this.state, loading: true });
  }
  stopLoad() {
    this.updateState({ ...this.state, loading: false });
  }
  toast(message: string, url = '') {
    this.updateState({ ...this.state, message: message });
    setTimeout(() => {
      this.hideToast();
    }, 1000);
    if (url) {
      this.router.navigate([url]);
    }
  }
  updateCompany(company: Companies) {
    this.updateState({ ...this.state, company: company });
  }
  updateCartHelper(cartHelper: CartHelper) {
    this.updateState({ ...this.state, cartHelper: cartHelper });
  }
  clearCartHelper() {
    this.updateState({ ...this.state, cartHelper: undefined });
  }
  hideToast() {
    this.updateState({ ...this.state, message: undefined, loading: false });
  }
  updateState(state: UxModel) {
    this.uxSub.next(state);
  }
  get state() {
    return this.uxSub.value;
  }
}
