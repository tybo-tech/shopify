import { Component, ViewEncapsulation } from '@angular/core';
import { HelperClass } from 'src/HelperClass';
import { Products, initProducts } from 'src/schema';
import { CrudService } from 'src/services/CrudService.ts/CrudService';
import { ProductService } from 'src/services/ProductService';
import { IListItem } from 'src/utils.models';
import { BreadcrumbItem, HeaderAction } from '../../shared/admin-header/admin-header.component';

@Component({
    selector: 'app-list-products',
    templateUrl: './list-products.component.html',
    styleUrls: ['./list-products.component.scss'],
    standalone: false
})
export class ListProductsComponent {
  items?: IListItem<Products>[];
  products: Products[] = [];
  filteredProducts: Products[] = [];
  isLoading = true;
  error: string | null = null;

  // Filter properties
  searchTerm = '';
  selectedCategory = '';
  selectedStatus = '';
  sortBy = 'name'; // Default sorting
  viewMode: 'dashboard' | 'grid' | 'list' = 'dashboard'; // Default view mode

  // Header configuration for Products page
  breadcrumbs: BreadcrumbItem[] = [
    { label: 'Admin', route: '/admin' },
    { label: 'Products', active: true }
  ];

  headerActions: HeaderAction[] = [
    {
      label: 'Add Product',
      icon: 'bi-plus-lg',
      type: 'primary',
      route: '/admin/add-product'
    },
    {
      label: 'Import Products',
      icon: 'bi-upload',
      type: 'secondary',
      action: () => this.importProducts()
    },
    {
      label: 'Export Products',
      icon: 'bi-download',
      type: 'secondary',
      action: () => this.exportProducts()
    }
  ];

  constructor(
    private productService: ProductService,
    private crud: CrudService
  ) {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.error = null;

    this.productService.listProducts().subscribe({
      next: (data) => {
        if (data && data.length) {
          this.products = data;
          this.filteredProducts = [...data]; // Initialize filtered products
          this.crud.list('categories').subscribe((categories) => {
            this.items = HelperClass.fromProductsToList(data, categories || []);
            this.isLoading = false;
          });
        } else {
          this.products = [];
          this.filteredProducts = [];
          this.isLoading = false;
        }
      },
      error: (error) => {
        console.error('Error fetching products:', error);
        this.error = 'Failed to load products. Please try again.';
        this.isLoading = false;
      }
    });
  }

  filterProducts(): void {
    let filtered = [...this.products];

    // Filter by search term
    if (this.searchTerm.trim()) {
      const searchLower = this.searchTerm.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchLower) ||
        product.description?.toLowerCase().includes(searchLower) ||
        product.slug?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by category (using category_id for now)
    if (this.selectedCategory) {
      // This would need to be enhanced to match category names to IDs
      // For now, we'll skip category filtering until we have the proper mapping
    }

    // Filter by status
    if (this.selectedStatus) {
      if (this.selectedStatus === 'available') {
        filtered = filtered.filter(product => product.availability === 1);
      } else if (this.selectedStatus === 'unavailable') {
        filtered = filtered.filter(product => product.availability === 0);
      }
    }

    this.filteredProducts = filtered;
    this.sortProducts(); // Apply sorting after filtering
  }
  getWeight(item: Products) {
    if (item?.metadata?.weight) {
      return `  <small> <i class="bi bi-box-seam" style="margin-left:2rem"></i> ${item.metadata.weight}  grams</small>`;
    }
    return ``;
  }

  deleteEVent(event: IListItem<Products>) {
    this.crud.delete('products', Number(event.id));
  }

  deleteProduct(product: Products): void {
    if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
      this.crud.delete('products', Number(product.id));
      this.loadProducts(); // Reload the list
    }
  }

  editProduct(product: Products): void {
    // Navigate to edit product page
    window.location.href = `/admin/update-product/${product.id}`;
  }

  viewProduct(product: Products): void {
    // Navigate to view product page
    window.location.href = `/admin/products/${product.id}`;
  }

  getStockStatus(quantity: number): { label: string; class: string } {
    if (quantity === 0) {
      return { label: 'Out of Stock', class: 'out-of-stock' };
    } else if (quantity <= 5) {
      return { label: 'Low Stock', class: 'low-stock' };
    } else {
      return { label: 'In Stock', class: 'in-stock' };
    }
  }

  getAvailabilityStatus(availability: number): { label: string; class: string } {
    return availability === 1
      ? { label: 'Available', class: 'available' }
      : { label: 'Unavailable', class: 'unavailable' };
  }

  formatPrice(price: string | number): string {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return `R ${numPrice.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  importProducts(): void {
    console.log('Import products functionality');
    // Implement import logic here
  }

  exportProducts(): void {
    console.log('Export products functionality');
    // Implement export logic here
  }

  // Enhanced header functionality
  clearSearch(): void {
    this.searchTerm = '';
    this.filterProducts();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.selectedStatus = '';
    this.filterProducts();
  }

  hasActiveFilters(): boolean {
    return !!(this.searchTerm || this.selectedCategory || this.selectedStatus);
  }

  // Quick stats methods
  getAvailableProductsCount(): number {
    return this.products.filter(product => product.availability === 1).length;
  }

  getLowStockCount(): number {
    return this.products.filter(product => product.quantity > 0 && product.quantity <= 5).length;
  }

  getFeaturedCount(): number {
    return this.products.filter(product => product.featured === 1).length;
  }

  getTotalValue(): number {
    return this.products.reduce((total, product) => total + (product.price * product.quantity), 0);
  }

  // Sorting functionality
  onSortChange(): void {
    this.sortProducts();
  }

  private sortProducts(): void {
    this.filteredProducts.sort((a, b) => {
      switch (this.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'name_desc':
          return b.name.localeCompare(a.name);
        case 'price':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'stock':
          return a.quantity - b.quantity;
        case 'stock_desc':
          return b.quantity - a.quantity;
        case 'created':
          return new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime();
        case 'created_desc':
          return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
        default:
          return 0;
      }
    });
  }

  // View mode functionality
  setViewMode(mode: 'dashboard' | 'grid' | 'list'): void {
    this.viewMode = mode;
  }

  // Template helper methods
  isNewProduct(product: Products): boolean {
    if (!product.created_at) return false;
    const productDate = new Date(product.created_at);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return productDate > thirtyDaysAgo;
  }

  isOnSale(product: Products): boolean {
    // Check if product has sale pricing or discount metadata
    return !!(product.metadata as any)?.on_sale || !!(product.metadata as any)?.discount_price;
  }

  getCategoryName(categoryId: number | null): string {
    const categoryMap: { [key: number]: string } = {
      1: 'Electronics • Phones',
      2: 'Electronics • Computers',
      3: 'Electronics • Audio',
      4: 'Electronics • Wearables',
      5: 'Electronics • Photography',
      6: 'Fragrance • Perfumes',
      7: 'Cosmetics • Makeup',
      8: 'Skincare • Beauty'
    };
    return categoryId ? categoryMap[categoryId] || 'General • Products' : 'General • Products';
  }

  getProductDescription(description: string | null): string {
    if (!description) return 'No description available for this product.';
    return description.length > 120 ? description.substring(0, 120) + '...' : description;
  }

  getStockStatusClass(quantity: number): string {
    if (quantity === 0) return 'low-stock';
    if (quantity <= 5) return 'medium-stock';
    return 'high-stock';
  }

  getStockIcon(quantity: number): string {
    if (quantity === 0) return 'bi bi-x-circle';
    if (quantity <= 5) return 'bi bi-exclamation-circle';
    return 'bi bi-check-circle';
  }

  getStockLabel(quantity: number): string {
    if (quantity === 0) return 'Out of Stock';
    if (quantity <= 5) return 'Low Stock';
    return 'In Stock';
  }

  handleImageError(event: any): void {
    event.target.style.display = 'none';
    const placeholderIcon = event.target.nextElementSibling;
    if (placeholderIcon) {
      placeholderIcon.style.display = 'flex';
    }
  }
}
