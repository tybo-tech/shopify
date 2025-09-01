import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { initUsers } from 'src/schema';
import { LoginService } from 'src/services/accounts/LoginService ';
import { ISection, createSlug } from 'src/utils.models';

@Component({
    selector: 'app-join-as-owner',
    templateUrl: './join-as-owner.component.html',
    styleUrls: ['./join-as-owner.component.scss'],
    standalone: false
})
export class JoinAsOwnerComponent {
  @Input() section?: ISection;
  loginForm: FormGroup;
  showError = false;
  errorMessage = '';
  user = initUsers;
  constructor(
    private fb: FormBuilder,
    private loginService: LoginService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      company: ['', [Validators.required]],
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password, email } = this.loginForm.value;
      this.user.email = email;
      this.user.password = password;
      this.user.username = username;
      this.user.metadata.companyName = this.loginForm.value.company;
      this.user.metadata.companySlug = createSlug(this.loginForm.value.company);

      this.user.role = 'owner';
      this.loginService.register(this.user).subscribe(
        (user) => {
          this.loginService.updateUserState(user);
          user.role === 'admin' && this.router.navigate(['/admin/']);
          user.role === 'owner' && this.router.navigate(['/home/thank-you-signing-up']);
          user.role === 'customer' && this.router.navigate(['/home/shop']);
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
}
