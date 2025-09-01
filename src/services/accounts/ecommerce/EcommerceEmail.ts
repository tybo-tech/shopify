import { Companies, OrderItems, Orders } from 'src/schema';

export class EcommerceEmail {
  orderItems(items: OrderItems[]) {
    return items
      .map(
        (item) => `
        <div style="margin-bottom: 20px; border-bottom: 1px solid #ccc; padding-bottom: 10px;">
          <img src="${item.productImage}" alt="${item.productName}" style="max-width: 100px; margin-right: 10px;"/>
          <div>
            <h4>${item.productName}</h4>
            <p>Price: R${item.productPrice}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Total: R${item.total}</p>
          </div>
        </div>
      `
      )
      .join('');
  }
  deliveryDetails(method: string, deliveryFee: number) {
    return `
        <div style="margin-top: 20px;">
          <h3>Delivery Details:</h3>
          <p>Delivery Method: ${method}</p>
          <p>Delivery Fee: R${deliveryFee}</p>
          <!-- Add other relevant delivery details here -->
        </div>
      `;
  }

  adminNotification(orderDetails: Orders) {
    const adminMessage = `
    <div style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; max-width: 600px; margin: auto; border: 1px solid #ddd;">
      <h2 style="color: #333; text-align: center;">New Order Notification</h2>
      <p style="color: #555;">A new order has been placed. Details:</p>
      ${this.orderItems(orderDetails.items)}
      ${this.deliveryDetails(
        orderDetails.metadata.deliveryMethod || 'Collection',
        orderDetails.metadata.deliveryFee || 0
      )}
      <p style="color: #333; font-weight: bold;">Total Price: R${
        orderDetails.total_price
      }</p>
      <p style="color: #555;">Customer: ${
        orderDetails.metadata.customer.username
      }</p>
      <p style="color: #555;">Contact Email: <a href="mailto:${
        orderDetails.metadata.customer.email
      }" style="color: #555; text-decoration: none;">${
        orderDetails.metadata.customer.email
      }</a></p>
    </div>
   `;
    return adminMessage;
}


  private generateOrderItemsHTML(items: OrderItems[]): string {
    return items
      .map(
        (item) => `
      <div style="margin-bottom: 20px; border-bottom: 1px solid #ccc; padding-bottom: 10px;">
        <img src="${item.productImage}" alt="${item.productName}" style="max-width: 100px; margin-right: 10px;"/>
        <div>
          <h4>${item.productName}</h4>
          <p>Price: R${item.productPrice}</p>
          <p>Quantity: ${item.quantity}</p>
          <p>Total: R${item.total}</p>
        </div>
      </div>
    `
      )
      .join('');
  }

  orderStatusUpdateEmail(orderDetails: Orders) {
    const orderItemsHTML = this.generateOrderItemsHTML(orderDetails.items);
    const newStatus = orderDetails.status;
    const deliveryDetailsHTML = `
      <div style="margin-top: 20px;">
        <h3 style="color: #333;">Delivery Details:</h3>
        <p style="color: #555;">Delivery Method: ${orderDetails.metadata.deliveryMethod}</p>
        <!-- Add other relevant delivery details here -->
      </div>
    `;

    const message = `
      <div style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; max-width: 600px; margin: auto; border: 1px solid #ddd;">
        <h2 style="color: #333; text-align: center;">Order Status Update</h2>
        <p style="color: #555;">Dear ${orderDetails.metadata.customer.username},</p>
        <p style="color: #555;">Your order status has been updated to <strong>${newStatus}</strong>. Here are the details:</p>
        ${orderItemsHTML}
        ${deliveryDetailsHTML}
        <p style="color: #333; font-weight: bold;">Total Price: R${orderDetails.total_price}</p>
        <p style="color: #555;">Thank you for choosing us!</p>
      </div>
    `;
    return message;
}


  orderPlacedEmailForCustomer(orderDetails: Orders, company: Companies) {
    const message = `
    <div style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; max-width: 600px; margin: auto; border: 1px solid #ddd;">
      <h2 style="color: #333; text-align: center;">Order Confirmation</h2>
      <p style="color: #555;">Dear ${
        orderDetails.metadata.customer.username
      },</p>
      <p style="color: #555;">Your order has been placed successfully! Here are the details:</p>
      ${this.orderItems(orderDetails.items)}
      ${this.deliveryDetails(
        orderDetails.metadata.deliveryMethod || 'Collection',
        orderDetails.metadata.deliveryFee || 0
      )}
      <p style="color: #333; font-weight: bold;">Total Price: R${
        orderDetails.total_price
      }</p>
      <p style="color: #555;">
        Thank you for shopping with us!
      </p>
      <br>
      <p style="color: #555;">
        Kind Regards, <br>
        ${company.name} <br>
        <a href="mailto:${company.metadata.noReplyEmail}" style="color: #555; text-decoration: none;">${company.metadata.noReplyEmail}</a> <br>
        ${company.phone} <br>
        <a href="${company.metadata.webUrl}" style="color: #555; text-decoration: none;">${company.metadata.webUrl}</a>
      </p>
    </div>
  `;
    return message;
  }

}
