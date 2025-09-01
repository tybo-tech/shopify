import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Companies } from 'src/schema';
import { EmailService } from 'src/services/accounts/EmailService';
import { IContactForm, ISection } from 'src/utils.models';

@Component({
    selector: 'app-contact-us',
    templateUrl: './contact-us.component.html',
    styleUrls: ['./contact-us.component.scss'],
    standalone: false
})
export class ContactUsComponent {
  @Input() section?: ISection;
  @Input() company?: Companies;

  eyeContactData: IContactForm = {
    name: '',
    email: '',
    message: '',
  };

  constructor(private emailService: EmailService, private router: Router) {}
  onSubmit() {
    console.log('Form Data:', this.eyeContactData, this.company);
    // You can perform further actions here, like sending an email
    // const toEmail = 'mrnnmthembu@gmail.com';
    const toEmail = this.company?.email || 'mrnnmthembu@gmail.com';
    const email = this.emailService.initIEmailAuth(
      this.eyeContactData.name,
      this.company?.name || '',
      toEmail,
      'Contact us',
      `
      <h5>Sender Email: ${this.eyeContactData.email}</h5>
      <h5>Message:</h5>
      <p>${this.eyeContactData.message}</p>
      `
    );
    const emailApiEndPoint = this.company?.metadata.emailApiEndPoint || '';
    emailApiEndPoint &&
      this.emailService
        .send_email_auth(email, emailApiEndPoint)
        .subscribe((res) => {
          console.log('Email sent:', res);
          this.router.navigate(['/message-sent']);
        });
  }
}
