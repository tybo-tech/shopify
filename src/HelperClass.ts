import { Categories, Products } from './schema';
import { ICardInput, IListItem } from './utils.models';

export class HelperClass {
  static toListItem<T>(keys: IListItem<T>, items: any[]): IListItem<T>[] {
    return items.map((item) => {
      // Map each item to an object conforming to IListItem
      return {
        imageUrl: item[keys.imageUrl],
        title: item[keys.title],
        description: item[keys.description],
        id: item[keys.id],
        item: item,
        // Add more properties as needed
      } as IListItem<T>;
    });
  }

  static toCard(keys: ICardInput, items: any[]): ICardInput[] {
    return items.map((item) => {
      // Map each item to an object conforming to CardInput
      return {
        id: item[keys.id],
        image: item[keys.image],
        title: item[keys.title],
        description: item[keys.description],
        // Add more properties as needed
      } as ICardInput;
    });
  }

  static fromProductsToList(data: Products[],categories: Categories[]): IListItem<Products>[] {
    let items: IListItem<Products>[] = [];
    if (data && data.length) {
      const keys: IListItem<Products> = {
        imageUrl: 'image_url',
        title: 'name',
        description: 'price',
        link: '',
        id: 'id',
        chips: [],
      };
      items = HelperClass.toListItem(keys, data);
      items.forEach((item) => {
        item.description = `R${Number(item.description).toFixed(
          2
        )} ${item.item &&HelperClass.getWeight(item.item)}`;
        item.link = `/admin/update-product/${item.id}`;
        const cat = categories.find((cat) => cat.id === item.item?.category_id);
        if(cat) item.chips = [cat.name];
      });
    }
    return items;
  }
  static getWeight(item: Products) {
    if (item?.metadata?.weight) {
      return `  <small> <i class="bi bi-box-seam" style="margin-left:2rem"></i> ${item.metadata.weight}  grams</small>`;
    }
    return ``;
  }
}
