// src/app/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UxService } from 'src/services/UxService';
import { LoginService } from 'src/services/accounts/LoginService ';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: false
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  showError = false;
  errorMessage = '';
  enableSignUp = true;
  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router,
    private uxService: UxService,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    const user = this.loginService.getUserSession();
    if (user && user.role === 'admin') {
      this.router.navigate(['/admin/']);
    }
    if (user && user.role === 'customer') {
      this.router.navigate(['/profile']);
    }
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      this.uxService.load();

      this.loginService.login(username, password).subscribe(
        (user) => {
          this.uxService.stopLoad();
          this.loginService.updateUserState(user);
          this.redirectToBackPage(
            user.role,
            this.route.snapshot.queryParams['back']
          );
        },
        (error) => {
          console.error();
          this.showError = true;
          this.uxService.toast(
            `Opps we could'nt log you in with these details`
          );
        }
      );
    } else {
      console.log('Form is invalid. Please fill in all required fields.');
    }
  }
  redirectToBackPage(role: string, backTo?: string) {
    if (backTo === 'checkout') {
      this.router.navigate([backTo]);
    } else {
      switch (role) {
        case 'admin':
          this.router.navigate(['/admin']);
          break;
        case 'customer':
          this.router.navigate(['/profile']);
          break;
        default:
          this.router.navigate(['/']);
          break;
      }
    }
  }
}
