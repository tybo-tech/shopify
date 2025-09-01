import { Injectable } from '@angular/core';
import { ICardInput } from 'src/utils.models';

@Injectable({ providedIn: 'root' })
export class CardService {
  // Generic converter
  toCard(keys: ICardInput, items: any[]): ICardInput[] {
    return (items || []).map((item) => ({
      id: item[keys.id],
      image: item[keys.image],
      title: item[keys.title],
      description: item[keys.description],
      imageHeight: keys.imageHeight || '',
      linkUrl: item['linkUrl'] || '',
      linkLabel: item['linkLabel'] || '',
      // Add more props as needed
    }));
  }

  // Product -> Card
  productToCard(products: any[]): ICardInput[] {
    return (products || []).map((p) => {
      const quantity = p.quantity || 0;
      let stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
      let stockText: string;

      if (quantity === 0) {
        stockStatus = 'out-of-stock';
        stockText = 'Out of Stock';
      } else if (quantity <= 5) {
        stockStatus = 'low-stock';
        stockText = `Only ${quantity} left`;
      } else {
        stockStatus = 'in-stock';
        stockText = 'In Stock';
      }

      return {
        id: p.id,
        image: p.image_url,
        title: p.name,
        description: `R${Number(p.price).toFixed(2)}`,
        imageHeight: '25rem',
        linkUrl: `/product/${p.id}`,
        quantity: quantity,
        stockStatus: stockStatus,
        stockText: stockText,
        // linkLabel: 'View Product'
      };
    });
  }

  // Category -> Card
  categoryToCard(categories: any[]): ICardInput[] {
    return (categories || []).map((c) => ({
      id: c.id,
      image: c.image_url,
      title: c.name,
      description: c.description,
      imageHeight: '20rem',
      linkUrl: `/home/shop/${c.id}`,
      // linkLabel: 'View Category'
    }));
  }
}
