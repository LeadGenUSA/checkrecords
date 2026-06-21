import { type NextRequest, NextResponse } from 'next/server';
import Tesseract from 'tesseract.js';

// Required for static export
export const dynamic = 'force-dynamic';

interface DetectedCode {
  type: 'sku' | 'barcode' | 'upc' | 'model' | 'serial' | 'unknown';
  value: string;
  confidence: number;
  location?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

interface SkuDetectionResult {
  detectedCodes: DetectedCode[];
  ocrText: string;
  confidence: number;
  processingTimeMs: number;
}

// Common patterns for different types of product codes
const CODE_PATTERNS = {
  sku: [
    /\b[A-Z]{2,4}-?\d{4,8}\b/g,           // SKU format: ABC-123456
    /\b\d{3,4}-?\d{3,4}-?\d{2,4}\b/g,     // SKU format: 123-456-78
    /\bSKU:?\s*([A-Z0-9-]{4,12})\b/gi,    // Explicit SKU label
  ],
  barcode: [
    /\b\d{12,14}\b/g,                     // UPC/EAN barcodes (12-14 digits)
    /\b[0-9]{8}\b/g,                      // Short barcodes (8 digits)
  ],
  upc: [
    /\bUPC:?\s*(\d{12})\b/gi,             // Explicit UPC label
    /\b\d{12}\b/g,                        // 12-digit UPC
  ],
  model: [
    /\bModel:?\s*([A-Z0-9-]{3,15})\b/gi,  // Model number
    /\bP\/N:?\s*([A-Z0-9-]{3,15})\b/gi,   // Part number
    /\bMPN:?\s*([A-Z0-9-]{3,15})\b/gi,    // Manufacturer part number
  ],
  serial: [
    /\bSerial:?\s*([A-Z0-9]{6,20})\b/gi,  // Serial number
    /\bS\/N:?\s*([A-Z0-9]{6,20})\b/gi,    // Serial number abbreviation
  ],
};

function extractCodes(text: string): DetectedCode[] {
  const codes: DetectedCode[] = [];

  // Extract different types of codes using patterns
  Object.entries(CODE_PATTERNS).forEach(([type, patterns]) => {
    patterns.forEach(pattern => {
      const matches = Array.from(text.matchAll(pattern));
      matches.forEach(match => {
        const value = match[1] || match[0]; // Use capture group if available
        if (value && value.length >= 3) {
          codes.push({
            type: type as DetectedCode['type'],
            value: value.trim(),
            confidence: calculateConfidence(value, type),
          });
        }
      });
    });
  });

  // Look for any other alphanumeric codes that might be SKUs
  const unknownCodes = text.match(/\b[A-Z0-9]{6,15}\b/g) || [];
  unknownCodes.forEach(code => {
    // Only add if not already detected
    if (!codes.some(c => c.value === code)) {
      codes.push({
        type: 'unknown',
        value: code,
        confidence: 0.3, // Lower confidence for unknown patterns
      });
    }
  });

  // Remove duplicates and sort by confidence
  const uniqueCodes = codes.filter((code, index, self) =>
    index === self.findIndex(c => c.value === code.value)
  );

  return uniqueCodes.sort((a, b) => b.confidence - a.confidence);
}

function calculateConfidence(value: string, type: string): number {
  let confidence = 0.5;

  // Boost confidence based on type-specific criteria
  switch (type) {
    case 'sku':
      if (value.includes('-') || value.includes('_')) confidence += 0.2;
      if (/^[A-Z]{2,4}\d+/.test(value)) confidence += 0.2;
      break;
    case 'barcode':
    case 'upc':
      if (/^\d{12}$/.test(value)) confidence += 0.3;
      if (/^\d{13}$/.test(value)) confidence += 0.3;
      break;
    case 'model':
      if (value.length >= 5 && value.length <= 12) confidence += 0.2;
      break;
  }

  // General quality checks
  if (value.length >= 6 && value.length <= 15) confidence += 0.1;
  if (/[A-Z]/.test(value) && /\d/.test(value)) confidence += 0.1;

  return Math.min(confidence, 1.0);
}

function cleanOcrText(text: string): string {
  return text
    .replace(/[^\w\s\-_:\/]/g, ' ') // Remove special chars except common ones
    .replace(/\s+/g, ' ')           // Normalize whitespace
    .trim()
    .toUpperCase();
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const formData = await request.formData();
    const file = formData.get('image') as File;

    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // Convert file to buffer for Tesseract
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Perform OCR with Tesseract.js
    const { data } = await Tesseract.recognize(buffer, 'eng', {
      logger: m => console.log(m), // Log progress
    });

    const rawText = data.text;
    const cleanedText = cleanOcrText(rawText);
    const detectedCodes = extractCodes(cleanedText);

    const processingTime = Date.now() - startTime;

    const result: SkuDetectionResult = {
      detectedCodes,
      ocrText: cleanedText,
      confidence: data.confidence / 100, // Convert to 0-1 scale
      processingTimeMs: processingTime,
    };

    return NextResponse.json({
      success: true,
      result,
      metadata: {
        imageSize: file.size,
        imageType: file.type,
        timestamp: new Date().toISOString(),
      }
    });

  } catch (error) {
    console.error('SKU detection error:', error);
    return NextResponse.json(
      {
        error: 'Failed to detect SKU/codes',
        processingTimeMs: Date.now() - startTime
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'SKU/Barcode detection endpoint',
    status: 'ready',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    detectionTypes: ['sku', 'barcode', 'upc', 'model', 'serial'],
    maxFileSize: '10MB',
    ocrEngine: 'Tesseract.js',
  });
}
