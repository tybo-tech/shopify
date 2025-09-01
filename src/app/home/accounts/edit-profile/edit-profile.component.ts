import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Users } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { UxService } from 'src/services/UxService';
import { LoginService } from 'src/services/accounts/LoginService ';

@Component({
    selector: 'app-edit-profile',
    templateUrl: './edit-profile.component.html',
    styleUrls: ['./edit-profile.component.scss'],
    standalone: false
})
export class EditProfileComponent implements OnInit {
  user?: Users;
  headings = {
    singlar: 'user',
    plural: 'users',
  };
  constructor(
    private loginService: LoginService,
    private router: Router,
    private crudService: CrudService,
    private route: ActivatedRoute,
    private uxService: UxService
  ) {}

  ngOnInit(): void {
    const user = this.loginService.getUserSession();
    if (!user) {
      // Redirect to login page if user is not authenticated
      this.router.navigate(['/login']);
    }
    user &&
      this.crudService.get(this.headings.plural, user.id).subscribe((data) => {
        this.user = data;
      });
  }

  onSubmit(): void {
    if (this.user) {
      this.save();
    }
  }
  save() {
    if (!this.user) return;
    this.uxService.load();
    const copy: Users = { ...this.user };
    delete copy.isLoggedIn;
    copy &&
      this.crudService
        .update(this.headings.plural, this.user.id, copy)
        .subscribe((data) => {
          if (data && data.id) {
            this.loginService.updateUserState(data);
          }
          this.uxService.stopLoad();
          this.redirectToBackPage(data.role, this.route.snapshot.queryParams['back']);
          // setTimeout(() => {
          //   this.uxService.toast(
          //     `${this.headings.plural} updated successfuly.`,
          //     '/profile'
          //   );
          // }, 500);
        });
  }
  redirectToBackPage(role: string, backTo?: string) {
    if (backTo === 'checkout') {
      this.router.navigate([backTo]);
    } else {
      role === 'admin' && this.router.navigate(['/admin/']);
      role === 'customer' && this.router.navigate(['/profile']);
      this.router.navigate(['/']);
    }
  }
}
