import { HelperClass } from './HelperClass';
import { IMAGE_PLACEHOLDER } from './settings';
import {
  IDeliveryFees,
  IGellery,
  IKeyValue,
  IListItem,
  IPage,
  IRange,
} from './utils.models';

export interface Categories {
  products?: Products[];
  id: number;
  name: string;
  description: string;
  image_url: string;
  parent_id: number;
  created_at: string;
  slug: string;
  featured: number;
  show_in_nav?: number;
  categories?: Categories[];
}
export interface Brands {
  id: number;
  name: string;
  slug: string;
  image_url: string;
}
export const initBrands: Brands = {
  id: 0,
  name: '',
  slug: '',
  image_url: '',
};

export const initCategories: Categories = {
  id: 0,
  name: '',
  description: '',
  slug: '',
  image_url: '',
  parent_id: 0,
  created_at: '',
  featured: 0,
};

export interface Variation {
  name: string;
  type: string;
  value?: string;
  error?: string; // Used as dafaults in campany table
  options: IKeyValue[];
}
export interface ProductMetadata {
compare_price?: number;
  options: Variation[];
  weight: number;
  type: string;
  images?: ProductImages[];
  categories?: { id: number; name: string; slug: string }[];
}
export interface ProductImages {
  url: string;
  caption: string;
}
export interface Products {
  id: number;
  campany_id: number;
  featured: number;
  on_sale: number;
  category_id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  slug: string;

  availability: number;
  image_url: string;
  created_at: string;
  metadata: ProductMetadata;
}

export const initProducts: Products = {
  id: 0,
  campany_id: 0,
  featured: 0,
  on_sale: 0,
  category_id: 0,
  name: '',
  description: '',
  slug: '',

  price: 0,
  quantity: 0,
  availability: 0,
  image_url: '',
  created_at: '',
  metadata: { options: [], weight: 0, type: 'simple' },
};

export interface Users {
  id: number;
  username: string;
  metadata: { companyName: string; companySlug: string };
  email: string;
  password: string;
  isLoggedIn?: boolean;
  role: string;
  phone_number: string;
  address_line_1: string;
  address_line_2: string;
  city: string;
  dob: string;
  address: string;
  latitude: number;
  longitude: number;
  url: string;
  created_at: string;
}

export const initUsers: Users = {
  id: 0,
  username: '',
  email: '',
  metadata: { companyName: '', companySlug: '' },
  password: '',
  role: '',
  phone_number: '',
  address_line_1: '',
  address_line_2: '',
  city: '',
  dob: '',
  address: '',
  latitude: 0,
  longitude: 0,
  url: '',
  created_at: '',
};

export interface Companies {
  id: number;
  name: string;
  logo: string;
  email: string;
  phone: string;
  description: string;
  address: string;
  twitter: string;
  facebook: string;
  tiktok: string;
  instagram: string;
  latitude: number;
  longitude: number;
  address_url: string;
  created_at: string;
  owner_id: string;
  metadata: CompanyMetaData;
}
export interface CompanyMetaData {
  logoSize?: string;
  orderPrefix?: string;
  pages?: IPage[];
  images?: IGellery[];
  deliveryFees?: IRange[];
  deliveryFeesTypes?: IDeliveryFees[];
  logos?: IGellery[];
  varations?: Variation[];
  useWeight?: string;
  noReplyEmail?: string;
  webUrl?: string;
  emailApiEndPoint?: string;

  //Enable Payment Methods
  enablePayfast?: boolean;
  enableYoco?: boolean;
  enableCashTransfer?: boolean;
  enableDemoMode?: boolean;

  // Yoco payments
  yocoPaymentKeyLive?: string;
  yocoPaymentKeySandBox?: string;

  // Payfast Payments
  payFastMerchantId?: string;
  payFastMerchantKey?: string;

  //Cash Transfer
  cashTransferBank?: string;
  cashTransferAccount?: string;
  cashTransferBranch?: string;
  cashTransferAccountType?: string;
  cashTransferAccountName?: string;

  //Delivery times
  processingTime?: string;
  enableProcessingTime?: boolean;

  // Styles
  logoSizePc?: string;
  logoSizeMobile?: string;
  navBackground?: string;
  navLinksColor?: string;
  navLinksColorActive?: string;
  secondaryNavBackground?: any;
  secondaryNavLinks?: any;
}

export const initCompanies: Companies = {
  id: 0,
  name: '',
  logo: '',
  description: '',
  address: '',
  email: '',
  phone: '',
  twitter: '',
  facebook: '',
  tiktok: '',
  instagram: '',
  latitude: 0,
  longitude: 0,
  address_url: '',
  created_at: '',
  owner_id: '',
  metadata: {},
};

export interface Orders {
  id: number;
  customer_id: number;
  company_id: number;
  status: string;
  order_no: string;
  prefix?: string;
  total_price: number;
  order_date: string;
  payment_method: string;
  payment_status: string;
  payment_date_time: string;
  payment_confirmed_by: string;
  created_at: string;
  slug: string;
  items: OrderItems[];
  metadata: OrderMetadata;
}
export function mapOrderToList(orders: Orders[]): IListItem<Orders>[] {
  const keys: IListItem<Orders> = {
    imageUrl: 'image_url',
    chips: [],
    title: 'name',
    description: 'price',
    link: '',
    id: 'id',
  };
  const items: IListItem<Orders>[] = HelperClass.toListItem(keys, orders) || [];
  items.forEach((item) => {
    const order: Orders | undefined = item.item;
    if (!order) return;
    item.description = order?.metadata?.customer?.username;
    item.date = order?.created_at;
    item.chips = [order?.status];
    item.title = `${order.order_no} <span style="margin-left:auto">R${order?.total_price}</span>`;
    item.imageUrl = order.items[0]?.productImage || IMAGE_PLACEHOLDER;
    item.link = `/admin/order/${item.id}`;
  });
  return items;
}
export interface OrderItems {
  total: number;
  productId: number;
  productName: string;
  productImage: string;
  productPrice: number;
  productWeight: number;
  quantity: number;
  subWeight: number;
  options: IOption[];
}
export interface IOption {
  name: string;
  value: string;
}
export interface ITrackStatus {
  status: string;
  date: string;
  by: string;
  notes: string;
}
export interface OrderMetadata {
  statuses?: ITrackStatus[];
  deliveryId?: string;
  delivery?: IDeliveryFees;
  deliveryFee?: number;
  weight?: number;
  items_total?: number;
  deliveryMethod?: string;
  customer: Users;
}

export const initOrders: Orders = {
  id: 0,
  customer_id: 0,
  company_id: 0,
  status: '',
  total_price: 0,
  order_date: '',
  order_no: '',
  payment_method: 'online',
  payment_status: '',
  payment_date_time: '',
  payment_confirmed_by: '',
  created_at: '',
  slug: '',
  items: [],
  metadata: { customer: initUsers },
};



// Product-Category mapping (many-to-many)
export interface ProductCategory {
  id: number;
  product_id: number;
  category_id: number;
  created_at: string;
  created_by?: number | null;
  updated_at?: string | null;
  updated_by?: number | null;
  status_id: number;
}

// Variation (e.g., Color, Size)
// export interface Variation {
//   id: number;
//   name: string;
//   description?: string | null;
//   image_url?: string | null;
//   metadata?: any; // Use a specific interface if you have a known shape
//   created_at: string;
//   created_by?: number | null;
//   updated_at?: string | null;
//   updated_by?: number | null;
//   status_id: number;
// }

// // Variation Option (e.g., Red, Large)
// export interface VariationOption {
//   id: number;
//   variation_id: number;
//   name: string;
//   description?: string | null;
//   image_url?: string | null;
//   metadata?: any;
//   created_at: string;
//   created_by?: number | null;
//   updated_at?: string | null;
//   updated_by?: number | null;
//   status_id: number;
// }

// Product Variation (product-variation-option link)
export interface ProductVariation {
  id: number;
  product_id: number;
  variation_id: number;
  option_id: number;
  metadata?: any;
  created_at: string;
  created_by?: number | null;
  updated_at?: string | null;
  updated_by?: number | null;
  status_id: number;
}
