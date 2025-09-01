export interface ICollectionData<T = any> {
  id: number;
  collection_id: string;
  parent_id?: string; // For nested collections
  data: T; // JSON data (inputs, styles, etc.)
  created_at?: string;
  updated_at?: string;
  selected?: boolean; // Used for checkboxes
}

export enum CollectionNames {
  FormConfig = 'form_config',
  TableConfig = 'table_config',
  ContentConfig = 'content_config',
  Modifiers = 'modifiers',
}
