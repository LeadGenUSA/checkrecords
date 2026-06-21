import { type NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import type { ProductAnalysis, OpenAIResponse } from '@/lib/types';

// Required for static export
export const dynamic = 'force-dynamic';
export const maxDuration = 300; // 5 minutes for image processing

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

// Helper functions for parsing AI responses
function extractField(text: string, field: string): string | null {
  const regex = new RegExp(`"${field}"\\s*:\\s*"([^"]+)"`, 'i');
  const match = text.match(regex);
  return match ? match[1] : null;
}

function extractFromText(text: string, pattern: RegExp): string | null {
  const match = text.match(pattern);
  return match ? match[1]?.trim() : null;
}

function extractFeatures(text: string): string[] {
  const featuresMatch = text.match(/"features"\s*:\s*\[([^\]]+)\]/);
  if (featuresMatch) {
    return featuresMatch[1]
      .split(',')
      .map(f => f.trim().replace(/['"]/g, ''))
      .filter(f => f.length > 0);
  }
  return [];
}

function generateTitleFromText(text: string): string {
  const productName = extractField(text, 'productName') ||
                     extractFromText(text, /(?:this is|appears to be|shows|product|item)[\s:]*([^.,\n]+)/i);
  const brand = extractField(text, 'brand');
  const model = extractField(text, 'model');

  let title = '';
  if (brand) title += brand + ' ';
  if (productName) title += productName + ' ';
  if (model) title += model;

  return title.trim();
}

function extractKeywords(text: string): string[] {
  const keywords: string[] = [];
  const keywordPatterns = [
    /(?:keywords?|tags?)[\s:]*([^.,\n]+)/i,
    /(?:features?|characteristics?)[\s:]*([^.,\n]+)/i
  ];

  keywordPatterns.forEach(pattern => {
    const match = text.match(pattern);
    if (match) {
      keywords.push(...match[1].split(/[,\s]+/).filter(k => k.length > 2));
    }
  });

  return [...new Set(keywords)]; // Remove duplicates
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;

    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    console.log(`🖼️ Processing image: ${file.name} (${Math.round(file.size / 1024)}KB)`);

    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString('base64');

    console.log('🤖 Calling OpenAI GPT-4o Vision API...');

    // Analyze image with GPT-4 Vision - simplified prompt for faster response
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this product image and provide a JSON response with:

{
  "productName": "specific product name",
  "brand": "brand name if visible",
  "model": "model number if visible",
  "condition": "New/Used/For Parts",
  "category": "eBay category name",
  "features": ["key feature 1", "key feature 2"],
  "ebayTitle": "80-char eBay optimized title",
  "description": "detailed product description",
  "detectedCodes": {"sku": "any visible codes"},
  "keywords": ["search", "keywords"]
}

Be specific and accurate. Focus on what you can clearly see.`
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
                detail: "high"
              }
            }
          ]
        }
      ],
      max_tokens: 1500,
      temperature: 0.1, // Lower temperature for more consistent results
    });

    const analysisText = response.choices[0]?.message?.content;

    if (!analysisText) {
      console.error('❌ No analysis text received from OpenAI');
      return NextResponse.json({ error: 'No analysis received' }, { status: 500 });
    }

    console.log('📄 Raw OpenAI response:', analysisText.substring(0, 200) + '...');

    // Parse the JSON response
    let analysis: ProductAnalysis;
    try {
      // Try to extract JSON from the response
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]) as ProductAnalysis;
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('❌ JSON parsing failed:', parseError);
      console.log('📄 Full response:', analysisText);

      // Create a fallback analysis from the text
      analysis = {
        productName: extractField(analysisText, 'product') || extractFromText(analysisText, /(?:this is|appears to be|shows|product|item)[\s:]*([^.,\n]+)/i) || 'Product',
        brand: extractField(analysisText, 'brand') || extractFromText(analysisText, /(?:brand|manufacturer|made by)[\s:]*([^.,\n]+)/i) || 'Unknown',
        model: extractField(analysisText, 'model') || extractFromText(analysisText, /(?:model|part number|version)[\s:]*([^.,\n]+)/i) || '',
        condition: extractField(analysisText, 'condition') || extractFromText(analysisText, /(new|used|refurbished|for parts|excellent|good|fair)/i) || 'Used',
        category: extractField(analysisText, 'category') || 'Electronics',
        features: extractFeatures(analysisText),
        ebayTitle: generateTitleFromText(analysisText) || 'Product Listing',
        description: analysisText.substring(0, 500) || 'Product description available',
        detectedCodes: {},
        keywords: extractKeywords(analysisText),
        rawAnalysis: analysisText
      };
    }

    console.log('✅ Analysis completed:', {
      productName: analysis.productName,
      brand: analysis.brand,
      success: true
    });

    return NextResponse.json({
      success: true,
      analysis,
      imageSize: file.size,
      processingTime: 'completed',
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('💥 Image analysis error:', error);

    // Provide helpful error messages
    let errorMessage = 'Failed to analyze image';
    if (error instanceof Error) {
      if (error.message.includes('timeout')) {
        errorMessage = 'Analysis timed out - try a smaller image or try again';
      } else if (error.message.includes('rate limit')) {
        errorMessage = 'API rate limit reached - please wait a moment and try again';
      } else {
        errorMessage = error.message;
      }
    }

    return NextResponse.json(
      {
        error: errorMessage,
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// ... existing code ... <helper functions>

export async function GET() {
  try {
    // Test OpenAI connectivity with a simple request
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        message: 'Image analysis endpoint',
        status: 'error',
        error: 'OpenAI API key not configured',
        openaiConfigured: false
      });
    }

    console.log('🧪 Testing OpenAI API connectivity...');

    // Quick test call with timeout
    const testResponse = await Promise.race([
      openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: "Say 'API Working'" }],
        max_tokens: 10,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Test timeout')), 10000)
      )
    ]) as OpenAIResponse;

    console.log('✅ OpenAI test successful');

    return NextResponse.json({
      message: 'Image analysis endpoint',
      status: 'ready',
      openaiConfigured: true,
      apiTest: testResponse.choices[0]?.message?.content || 'No response',
      model: 'gpt-4o',
      maxDuration: '300 seconds',
      timeout: '60 seconds'
    });
  } catch (error) {
    console.error('❌ OpenAI test failed:', error);
    return NextResponse.json({
      message: 'Image analysis endpoint',
      status: 'error',
      openaiConfigured: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
