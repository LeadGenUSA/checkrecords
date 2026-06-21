import { type NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import type { EbayApiItemSummary } from '@/lib/types';

// Required for static export
export const dynamic = 'force-dynamic';

interface EbaySearchResult {
  itemId: string;
  title: string;
  price: number;
  condition: string;
  sold: boolean;
  soldDate?: string;
  imageUrl: string;
}

interface PriceResearch {
  averagePrice: number;
  medianPrice: number;
  priceRange: {
    min: number;
    max: number;
  };
  recentSales: EbaySearchResult[];
  totalSold: number;
  suggestedPrice: number;
}

// Use the production access token directly
function getEbayAccessToken(): string {
  const accessToken = process.env.EBAY_ACCESS_TOKEN;
  if (!accessToken) {
    throw new Error('eBay production access token not configured');
  }
  return accessToken;
}

async function searchCompletedListings(productName: string, accessToken: string): Promise<EbaySearchResult[]> {
  try {
    const baseUrl = process.env.EBAY_SANDBOX === 'true'
      ? 'https://api.sandbox.ebay.com'
      : 'https://api.ebay.com';

    console.log('Searching eBay for:', productName);
    console.log('Using production eBay API:', baseUrl);

    const response = await axios.get(
      `${baseUrl}/buy/browse/v1/item_summary/search`,
      {
        params: {
          q: productName,
          filter: 'buyingOptions:{AUCTION|FIXED_PRICE},deliveryCountry:US,conditionIds:{1000|1500|2000|2500|3000|4000|5000}',
          sort: 'endTimeSoonest',
          limit: 50,
        },
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'X-EBAY-C-MARKETPLACE-ID': 'EBAY_US',
          'X-EBAY-C-ENDUSERCTX': 'affiliateCampaignId=<ePNCampaignId>,affiliateReferenceId=<referenceId>'
        },
      }
    );

    console.log('eBay API Response:', response.status, response.data?.itemSummaries?.length || 0, 'items');

    return response.data.itemSummaries?.map((item: EbayApiItemSummary) => ({
      itemId: item.itemId,
      title: item.title,
      price: item.price?.value || 0,
      condition: item.condition,
      sold: item.sellingStatus === 'ENDED_WITH_SALES',
      imageUrl: item.image?.imageUrl || '',
    })) || [];

  } catch (error) {
    console.error('eBay search error:', error);
    if (axios.isAxiosError(error)) {
      console.error('eBay API Error Response:', error.response?.data);
      console.error('eBay API Status:', error.response?.status);
    }
    return [];
  }
}

function calculatePriceInsights(results: EbaySearchResult[]): PriceResearch {
  const soldItems = results.filter(item => item.sold);
  const prices = soldItems.map(item => item.price).filter(price => price > 0);

  if (prices.length === 0) {
    return {
      averagePrice: 0,
      medianPrice: 0,
      priceRange: { min: 0, max: 0 },
      recentSales: [],
      totalSold: 0,
      suggestedPrice: 0,
    };
  }

  prices.sort((a, b) => a - b);

  const averagePrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
  const medianPrice = prices[Math.floor(prices.length / 2)];
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  // Suggest price 5-10% above average for competitiveness
  const suggestedPrice = Math.round(averagePrice * 1.075);

  return {
    averagePrice: Math.round(averagePrice),
    medianPrice: Math.round(medianPrice),
    priceRange: {
      min: Math.round(minPrice),
      max: Math.round(maxPrice),
    },
    recentSales: soldItems.slice(0, 10),
    totalSold: soldItems.length,
    suggestedPrice,
  };
}

export async function POST(request: NextRequest) {
  let productName: string | undefined;
  let brand: string | undefined;
  let model: string | undefined;

  try {
    const requestData = await request.json();
    productName = requestData.productName;
    brand = requestData.brand;
    model = requestData.model;

    if (!productName) {
      return NextResponse.json({ error: 'Product name is required' }, { status: 400 });
    }

    // Build search query
    let searchQuery = productName;
    if (brand) searchQuery = `${brand} ${searchQuery}`;
    if (model) searchQuery = `${searchQuery} ${model}`;

    // Get production eBay access token
    const accessToken = getEbayAccessToken();

    // Search completed listings using production API
    const searchResults = await searchCompletedListings(searchQuery, accessToken);

    // Calculate price insights
    const priceResearch = calculatePriceInsights(searchResults);

    console.log('Price research completed:', {
      searchQuery,
      totalResults: searchResults.length,
      soldItems: priceResearch.totalSold,
      suggestedPrice: priceResearch.suggestedPrice
    });

    return NextResponse.json({
      success: true,
      productName,
      searchQuery,
      priceResearch,
      totalResults: searchResults.length,
      source: 'production-ebay-api',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Price research error:', error);

    // Return mock data as fallback
    const mockData: PriceResearch = {
      averagePrice: 299,
      medianPrice: 295,
      priceRange: { min: 250, max: 350 },
      recentSales: [
        {
          itemId: 'fallback-1',
          title: 'API Error - Fallback Pricing',
          price: 299,
          condition: 'Used',
          sold: true,
          soldDate: '2024-01-15',
          imageUrl: ''
        }
      ],
      totalSold: 1,
      suggestedPrice: 309,
    };

    return NextResponse.json({
      success: true,
      productName: productName || 'Unknown',
      priceResearch: mockData,
      source: 'fallback-data',
      error: error instanceof Error ? error.message : 'API Error',
      timestamp: new Date().toISOString()
    });
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'eBay price research endpoint',
    status: 'ready',
    ebayConfigured: !!process.env.EBAY_ACCESS_TOKEN,
    sandbox: process.env.EBAY_SANDBOX === 'true',
    tokenLength: process.env.EBAY_ACCESS_TOKEN?.length || 0
  });
}
