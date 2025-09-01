import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { api } from 'src/settings';
import { Companies, OrderItems, Orders } from 'src/schema';
import { EcommerceEmail } from './ecommerce/EcommerceEmail';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  url: string;
  ecommerceHelper: EcommerceEmail;

  constructor(private http: HttpClient) {
    this.url = api;
    this.ecommerceHelper = new EcommerceEmail();
  }

  sendGeneralTextEmail(data: Email): Observable<any> {
    return this.http.post<any>(`${this.url}/email/general-email.php`, data);
  }
  send_email_auth(data: IEmailAuth, emailApiEndPoint: string): Observable<any> {
    return this.http.post<any>(emailApiEndPoint, data);
  }


  sendOrderPlacedEmailForCustomer(
    toEmail: string,
    toName: string,
    fromEmail: string,
    fromName: string,
    orderDetails: Orders,
    company: Companies
  ) {
    debugger
    const message = this.ecommerceHelper.orderPlacedEmailForCustomer(
      orderDetails,
      company
    );
    // Sending email to customer
    if (!company.metadata.emailApiEndPoint) alert('Email API endpoint not set');
    company.metadata.emailApiEndPoint &&
      this.send_email_auth(
        {
          message: message,
          recipient_email: toEmail,
          recipient_name: toName,
          sender_name: fromName,
          subject: 'Order Placed Successfully',
        },
        company.metadata.emailApiEndPoint
      ).subscribe();

  
  }

  sendAdminNotification(
    toEmail: string,
    toName: string,
    fromEmail: string,
    fromName: string,
    orderDetails: Orders,
    emailApiEndPoint: string,
  ) {
    // Sending email notification to admin
    const adminMessage = this.ecommerceHelper.adminNotification(orderDetails);
    
    this.send_email_auth({
      message: adminMessage,
      recipient_email: toEmail,
      recipient_name: toName,
      sender_name: fromName,
      subject: 'New Order Notification',
    }, emailApiEndPoint).subscribe();

  }

  sendOrderStatusUpdateEmail(
    orderDetails: Orders,
    fromName: string,
    fromEmail: string,
    emailApiEndPoint: string,
  ) {
    const newStatus = orderDetails.status;
    const customerEmail = orderDetails.metadata.customer.email;
    const message = this.ecommerceHelper.orderStatusUpdateEmail(orderDetails);
    const subject = `Order Status Update: ${newStatus}`;

    this.send_email_auth({
      message,
      recipient_email: customerEmail,
      recipient_name: orderDetails.metadata.customer.username,
      sender_name: fromName,
      subject,
    }, emailApiEndPoint).subscribe();
  }

  sendPasswordResetLinkEmail(
    toEmail: string,
    toName: string,
    fromEmail: string,
    fromName: string,
    url: string,
    company: Companies,
  ) {
    const message = `
    <div style="max-width: 600px">
    <img
      src="${company.logo}"
      style="width: 120px; margin-bottom: 15px; margin-top: 20px"
      alt=""
    />
  
    <h3> Password Reset Link.</h3>
    <p style="padding: 0; padding-top: 8px">Dear ${toName}</p>
  
    <p style="padding: 0; padding-top: 8px">
  
    We have received a request to reset your 
    password for your New Vision account. 
    To reset your password, please click on the link below:


    </p>

    <p style="padding: 0; padding-top: 8px">${url}</p>

    <p style="padding: 0; padding-top: 8px">
    Thank you for choosing New Vision. 
    If you have any further questions or need assistance, 
    please don't hesitate to contact our support team at support@newvisionsa.co.za
    </p>

    <p style="padding: 0; padding-top: 8px">
      Best regards, <br />
  
      ${company.name} Support Team
      <a href="mailto:${company.email}" style="color: #555; text-decoration: none;">${company.email}</a>



    </p>
  </div>
    `;
    company.metadata.emailApiEndPoint && this.send_email_auth({
      message,
      recipient_email: toEmail,
      recipient_name: toName,
      sender_name: fromName,
      subject: 'Password Reset Link',
    },company.metadata.emailApiEndPoint).subscribe();

  }

  initIEmailAuth(
    sender_name: string,
    recipient_name: string,
    recipient_email: string,
    subject: string,
    message: string
  ): IEmailAuth {
    return {
      sender_name,
      recipient_name,
      recipient_email,
      subject,
      message,
    };
  }
}

export interface Email {
  FromPhone: string;
  FromEmail: string;
  FromName: string;
  ToName: string;
  ToEmail: string;
  Subject: string;
  Message: string;
}

export interface IEmailAuth {
  sender_name: string;
  recipient_name: string;
  recipient_email: string;
  subject: string;
  message: string;
}
