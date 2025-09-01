import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { initUsers } from 'src/schema';
import { LoginService } from 'src/services/accounts/LoginService ';

@Component({
    selector: 'app-sign-up',
    templateUrl: './sign-up.component.html',
    styleUrls: ['./sign-up.component.scss'],
    standalone: false
})
export class SignUpComponent {
  loginForm: FormGroup;
  showError = false;
  errorMessage = '';
  user = initUsers;
  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password, email } = this.loginForm.value;
      this.user.email = email;
      this.user.password = password;
      this.user.username = username;
      this.user.role = 'customer';
      this.loginService.register(this.user).subscribe(
        (user) => {
          this.loginService.updateUserState(user);
          this.redirectToBackPage(
            user.role,
            this.route.snapshot.queryParams['back']
          );
        },
        (error) => {
          console.error(error);
          this.showError = true;
          this.errorMessage = error;
        }
      );
    } else {
      console.log('Form is invalid. Please fill in all required fields.');
    }
  }
  redirectToBackPage(role: string, backTo?: string) {
    if (backTo === 'checkout') {
      //Navigate to edit-profile and then checkout
      this.router.navigate(['/edit-profile'], {
        queryParams: { back: 'checkout' },
      });
    } else {
      role === 'admin' && this.router.navigate(['/admin/']);
      role === 'customer' && this.router.navigate(['/profile']);
      this.router.navigate(['/']);
    }
  }
}
