import {
  Companies,
  IOption,
  OrderItems,
  Orders,
  Products,
  Users,
  initOrders,
} from 'src/schema';
import { ORDER } from 'src/settings';
import { ICartOptions, IRange } from 'src/utils.models';

export class CartHelper {
 
  order?: Orders;
  ranges: IRange[] = [];
  company?: Companies;

  addToCart(options: ICartOptions, product: Products, company: Companies) {
    this.loadOrder();
    if (!this.order || !company) return;
    this.company = company;
    const itemExist = this.getItem(options, product, this.order);

    if (itemExist) {
      // If the item already exists, update the quantity and recalculate the total
      itemExist.quantity += options.quantity;
      itemExist.total = itemExist.quantity * itemExist.productPrice;
    } else {
      // If the item doesn't exist, add a new item to the cart
      const selectedOptions: IOption[] = [];
      product.metadata.options.forEach((o) => {
        selectedOptions.push({ name: o.name, value: o.value || '' });
      });
      const newItem: OrderItems = {
        productId: product.id,
        options: selectedOptions,
        productWeight: product.metadata.weight,
        productImage: product.image_url,
        productPrice: product.price,
        productName: product.name,
        subWeight: Number(product.metadata.weight) * options.quantity,
        quantity: options.quantity,
        total: product.price * options.quantity, // Calculate total for the new item
      };
      this.order.items.push(newItem);
    }

    // Update the total for the entire order
    this.calculateOrderTotal(this.order);

    // Save the updated order to local storage
    this.saveOrder();
  }

  getItem(options: ICartOptions, product: Products, order: Orders) {
    return order.items.find(
      (x) =>
        x.productId === product.id && this.compareOptions(x.options, options)
    );
  }

  compareOptions(options1: IOption[], options2: ICartOptions): boolean {
    if (!options2 || !options2.options) {
      return false;
    }
    return this.compareOptionsArray(options1, options2.options);
  }

  compareOptionsArray(array1: IOption[], array2: IOption[]): boolean {
    return (
      array1.length === array2.length &&
      array1.every(
        (item, index) =>
          item.name === array2[index].name && item.value === array2[index].value
      )
    );
  }
  get cart() {
    return (
      this.order?.items.reduce((total, item) => total + item.quantity, 0) || 0
    );
  }
  loadOrder() {
    const storage = localStorage.getItem(ORDER);
    if (storage) {
      const item = JSON.parse(storage) as Orders;
      if (item.status) this.order = item;
    }
    if (!this.order) {
      this.order = initOrders;
      this.order.status = 'draft';
    }
  }
  saveOrder() {
    localStorage.setItem(ORDER, JSON.stringify(this.order));
  }

  clearOrder() {
    this.order = undefined;
    localStorage.removeItem(ORDER);
  }
  calculateOrderTotal(order: Orders): void {
    // Calculate the total for the entire order based on item totals
    order.total_price = 0;
    const items_total = order.items.reduce(
      (total, item) => total + item.total,
      0
    );

    if (this.isDelivery) {
      order.total_price = Number(order.metadata.deliveryFee);
    }
    order.metadata.items_total = items_total;
    this.calculateDeliveryFee(order);
    order.total_price += items_total;
    order.total_price += order.metadata.deliveryFee || 0;
  }
  calculateDeliveryFee(order: Orders) {
    if (this.company) {
      const useWeight = this.company.metadata.useWeight === 'Yes';
      if (useWeight) {
        this.calculateWeight(order);
      }
    }
  }
  calculateWeight(order: Orders) {
    const weight = order.items.reduce(
      (weight, item) => weight + item.subWeight,
      0
    );
    order.metadata.weight = weight;
    order.metadata.deliveryFee =
      this.company?.metadata.deliveryFees?.find(
        (x) => weight >= x.min && weight <= x.max
      )?.value || 0;
  }

  updateCartItem(item: OrderItems, newQuantity: number) {
    if (!this.order) return;

    // Find the item in the cart
    const cartItem = this.order.items.find((x) => x === item);

    if (cartItem) {
      // Update the quantity and recalculate the total
      cartItem.quantity = newQuantity;
      cartItem.total = cartItem.quantity * cartItem.productPrice;
      cartItem.subWeight = cartItem.quantity * cartItem.productWeight;

      // Update the total for the entire order
      this.calculateOrderTotal(this.order);

      // Save the updated order to local storage
      this.saveOrder();
    }
  }

  removeCartItem(item: OrderItems) {
    if (!this.order) return;

    // Remove the item from the cart
    this.order.items = this.order.items.filter((x) => x !== item);

    // Update the total for the entire order
    this.calculateOrderTotal(this.order);

    // Save the updated order to local storage
    this.saveOrder();
  }
  onCustomerChange(customer: Users) {
    if (!this.order) return;
    this.order.customer_id = customer.id;
    if (!this.order.metadata) {
      this.order.metadata = { customer: customer };
      this.saveOrder();
      return;
    }
    this.order.metadata.customer = customer;
    this.saveOrder();
  }
  updateDelivery(company: Companies) {
    if (!this.order) return;
    this.order.metadata.delivery = company.metadata.deliveryFeesTypes?.find(
      (x) => x.id === this.order?.metadata.deliveryId
    );
    if (this.order.metadata.delivery) {
      this.order.metadata.deliveryFee = this.order.metadata.delivery.price;
      this.order.metadata.deliveryMethod = this.order.metadata.delivery.name;
      this.isDelivery === this.order.metadata.delivery.price > 0;
    }
    // this.order.metadata.deliveryMethod = '';
    // this.ranges = company.metadata.deliveryFees || [];
    this.calculateOrderTotal(this.order);
    this.saveOrder();
  }
  get isDelivery() {
    return 'delivery' === this.order?.metadata.deliveryMethod;
  }
  updatePayment(method: string) {
    if (!this.order) return;
    this.order.payment_method = method;
    this.saveOrder();
  }
  replace(data: Orders) {
    this.order = data;
    this.saveOrder();
  }
  get productName() {
    return (
      this.order?.items
        .map((x) => x.productName + ' ')
        .toString()
        .trim() || ''
    );
  }
}
