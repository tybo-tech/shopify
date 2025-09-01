import { CartHelper } from './classes/CartHelper';
import { Categories, Companies, IOption } from './schema';
import { SectionInput } from './sections';

export interface IListItem<T> {
  imageUrl: string;
  title: string;
  date?: string;
  link: string;
  id: string;
  description: string;
  item?: T;
  chips: string[];
  // Add more properties as needed
}

export interface ICardInput {
  id: any;
  image: string;
  title: string;
  imageHeight: string;
  description: string;
  linkUrl?: string;
  linkLabel?: string;
  // Stock information
  quantity?: number;
  stockStatus?: 'in-stock' | 'low-stock' | 'out-of-stock';
  stockText?: string;
}

export interface INav {
  name: string;
  link: string;
  icon: string;
  roles: string[];
}
export interface ICartOptions {
  quantity: number;
  options: IOption[];
}
// export interface CheckoutFormData {
//   firstName: string;
//   lastName: string;
//   email: string;
//   phone: string;
//   streetAddress: string;
//   city: string;
//   postalCode: string;
// }
export interface UxModel {
  loading?: boolean;
  message?: string;
  company?: Companies;
  cartHelper?: CartHelper;
  messageClass?: string;
}
export interface ICategoryHelper {
  categories?: Categories[];
}
export interface UxModel {
  loading?: boolean;
  message?: string;
  company?: Companies;
  messageClass?: string;
}
// export const initCheckoutFormData: CheckoutFormData = {
//   firstName: '',
//   lastName: '',
//   streetAddress: '',
//   email: '',
//   phone: '',
//   city: '',
//   postalCode: '',
// };
export interface ISlide {
  text: string;
  image: string;
  subText: string;
  link: string;
  label: string;
}

export interface IGellery {
  url: string;
  alt: string;
}
export interface IRange {
  min: number;
  max: number;
  value: number;
}
export interface IDeliveryFees {
  id: string;
  name: string;
  price: number;
}
export interface IPage {
  id: string;
  name: string;
  link: string;
  showOnNav: string;
  sections: ISection[];
}
export interface IKeyValue {
  key: string;
  value: any;
  code?: string;
  type?: string;
  imageUrl?: string;
}

export interface ISectionSettings {
  [key: string]: IKeyValue;
}
export interface ISection {
  pageId: string;
  type: string;
  settings: ISectionSettings;
  isArray: boolean;
  inputs: SectionInput[];
  open?: boolean;
}
export function toggleNav(id = 'side-nav') {
  const item = document.getElementById(id);
  if (item) {
    item.classList.toggle('visible');
  }
}
export interface IContactForm {
  name: string;
  email: string;
  message: string;
}
export interface IInclude {
  columnName: string;
  tableName: string;
}

export interface IValidationModel {
  name: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  postalCode: string;
  deliveryError: string;
}
export const  initValidations: IValidationModel = {
    name: '',
    email: '',
    city: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    postalCode: '',
    deliveryError: '',
  };
export const createSlug = (name: string, hard = false): string => {
  let slug = name
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters except space and hyphen
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .trim();
  if (hard) {
    const date = new Date();
    slug += date.getTime();
    slug += date.getSeconds();
  }
  return slug;
};
