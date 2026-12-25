export type ChapterId = 'earthenware' | 'orah' | 'rayaa';

export type ActiveRoute = 'cover' | ChapterId | 'journal';

export interface CatalogPricing {
  regular_bdt: number | null;
  sale_bdt: number | null;
  currency: string;
  display: string;
  is_on_sale: boolean;
}

export interface CatalogMedia {
  image_url: string;
  permalink: string;
}

export interface CatalogEditorial {
  hotspot_spread_id: string | null;
  hotspot_x_percent: number | null;
  hotspot_y_percent: number | null;
}

export interface CatalogProduct {
  id: number;
  sku_code: string;
  chapter: ChapterId;
  chapter_label: string;
  collection: string;
  is_limited_edition: boolean;
  title: string;
  subtitle: string;
  pricing: CatalogPricing;
  stock_status: string;
  dimensions: string[];
  short_description: string;
  description: string;
  media: CatalogMedia;
  editorial: CatalogEditorial;
}

export interface CatalogCollectionMeta {
  name: string;
  count: number;
}

export interface CatalogChapterMeta {
  id: ChapterId;
  label: string;
  count: number;
  collections: CatalogCollectionMeta[];
}

export interface CatalogDataset {
  catalog_meta: {
    brand: string;
    edition: string;
    currency: string;
    total_products: number;
    pricing_available_count: number;
    pricing_upon_inquiry_count: number;
    chapters: CatalogChapterMeta[];
  };
  products: CatalogProduct[];
}

export interface InquiryBagItem {
  productId: number;
  quantity: number;
}
