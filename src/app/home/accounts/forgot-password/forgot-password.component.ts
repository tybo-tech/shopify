import { Component, HostListener } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Users } from 'src/schema';
import { UxService } from 'src/services/UxService';
import { EmailService } from 'src/services/accounts/EmailService';
import { LoginService } from 'src/services/accounts/LoginService ';
import { BASE, TOKEN } from 'src/settings';

@Component({
    selector: 'app-forgot-password',
    templateUrl: './forgot-password.component.html',
    styleUrls: ['./forgot-password.component.scss'],
    standalone: false
})
export class ForgotPasswordComponent {
  email = '';
  existingUser?: Users;
  constructor(
    private routeTo: Router,
    private userService: LoginService,
    private emailService: EmailService,
    private uxService: UxService
  ) {}

  ngOnInit() {}

  @HostListener('window:keyup', ['$event'])
  keyEvent(event: KeyboardEvent) {
    if (event.code === 'NumpadEnter' || event.code === 'Enter') {
      this.verifyEmail();
    }
  }

  verifyEmail() {
    if (!this.email || !this.email.includes('@')) {
      this.uxService.toast(`Please enter the valid email address`);
      return;
    }
    this.uxService.load();
    this.userService.verifyEmail({ Email: this.email }).subscribe((user) => {
      this.uxService.stopLoad();
      if (user && user.id) {
        this.existingUser = user;
        user.email = this.email;
        const company = this.uxService.state.company;
        company &&
        company.metadata.noReplyEmail &&
          this.emailService.sendPasswordResetLinkEmail(
            user.email,
            user.username,
            company.metadata.noReplyEmail,
            company.name,
            `${BASE}/${TOKEN}/${user.id}`,
            company
          );
        this.routeTo.navigate(['/feedback/reset-password', user.email]);
      } else {
        this.existingUser = undefined;
        this.uxService.toast(
          `We couldn't find any account matching this email address, try again`
        );
      }
    });
  }
}
