// Shared TypeScript interfaces for Better Lister AI

export interface ProductAnalysis {
  productName: string;
  brand?: string;
  model?: string;
  condition: string;
  category: string;
  features: string[];
  ebayTitle?: string;
  description: string;
  detectedCodes?: Record<string, string>;
  keywords: string[];
  categoryId?: string;
  rawAnalysis?: string;
}

export interface DetectedCode {
  type: string;
  value: string;
  confidence: number;
}

export interface SKUDetectionResult {
  detectedCodes: DetectedCode[];
  ocrText: string;
  confidence: number;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface PriceResearch {
  averagePrice: number;
  medianPrice: number;
  priceRange: PriceRange;
  suggestedPrice: number;
  totalSold: number;
}

export interface PricingData {
  priceResearch: PriceResearch;
}

export interface EbayListingData {
  title: string;
  description: string;
  price: number;
  quantity: number;
  categoryId: string;
  condition: string;
  itemSpecifics: Record<string, string>;
  imageUrls: string[];
  sku?: string;
}

export interface EbayListingResult {
  success: boolean;
  listing: {
    listingId: string;
    sku: string;
    status: string;
    error?: string;
    ebayItemId?: string;
  };
}

export interface DetectedItem {
  id: string;
  croppedImageUrl?: string;
  analysis: ProductAnalysis;
  detectedCodes: {
    sku?: string;
    barcode?: string;
    upc?: string;
    model?: string;
  };
  ebayListing: {
    title: string;
    description: string;
    itemSpecifics: Record<string, string>;
    categoryId: string;
    keywords: string[];
  };
  pricing: {
    suggestedPrice: number;
    averagePrice: number;
    priceRange: PriceRange;
    confidence: number;
  };
  listingStatus: 'draft' | 'ready' | 'listed' | 'error';
  ebayItemId?: string;
}

export interface ProcessedImage {
  id: string;
  originalFilename: string;
  detectedItems: DetectedItem[];
  processingTime: number;
  status: 'completed' | 'error' | 'processing';
  error?: string;
}

export interface ProcessingStep {
  step: number;
  name: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  message?: string;
  progress?: number;
}

export interface BatchProcessRequest {
  images: string[];
  autoList?: boolean;
  priceStrategy?: 'competitive' | 'aggressive' | 'premium';
}

export interface BatchProcessResponse {
  success: boolean;
  batchId: string;
  totalImages: number;
  totalItemsDetected: number;
  totalListingsCreated: number;
  processedImages: ProcessedImage[];
  processingSteps: ProcessingStep[];
  summary: {
    successfulListings: number;
    failedListings: number;
    totalValue: number;
    averagePrice: number;
    processingTimeMs: number;
  };
}

export interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  name: string;
  size: number;
  compressedData: string;
}

export interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string | null;
    };
  }>;
}

export interface EbayApiItemSummary {
  itemId: string;
  title: string;
  price?: {
    value: number;
    currency: string;
  };
  condition: string;
  sellingStatus?: string;
  image?: {
    imageUrl: string;
  };
}
