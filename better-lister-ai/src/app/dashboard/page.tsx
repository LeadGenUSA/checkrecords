"use client";

import React, { useState, useCallback } from 'react';
import { Upload, Package, Search, DollarSign, Send, RefreshCw, TestTube, AlertCircle, X, CheckCircle, Download } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import type { UploadedImage, ProcessedImage, DetectedItem } from '@/lib/types';

interface ProcessingStep {
  name: string;
  message: string;
}

export default function DashboardPage() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingStep, setProcessingStep] = useState<ProcessingStep | null>(null);
  const [listings, setListings] = useState<DetectedItem[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isTestingOpenAI, setIsTestingOpenAI] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("upload");

  // Add error to the list
  const addError = (error: string) => {
    setErrors(prev => [...prev, `${new Date().toLocaleTimeString()}: ${error}`]);
  };

  // Clear errors
  const clearErrors = () => {
    setErrors([]);
  };

  // Export listings to CSV with enhanced eBay bulk upload format
  const exportToCSV = () => {
    if (listings.length === 0) {
      addError('No listings to export. Process some images first.');
      return;
    }

    // Enhanced CSV headers for eBay File Exchange format
    const headers = [
      '*Action(SiteID=US|Country=US|Currency=USD|Version=1193)',
      '*Category',
      '*Title',
      '*Description',
      '*ConditionID',
      '*StartPrice',
      'Quantity',
      '*Duration',
      '*Format',
      'BuyItNowPrice',
      'PayPalAccepted',
      'PayPalEmailAddress',
      'ShippingType',
      'ShippingService-1:Option',
      'ShippingService-1:Cost',
      'DispatchTimeMax',
      'ReturnsAcceptedOption',
      'RefundOption',
      'ReturnsWithinOption',
      'ShippingCostPaidByOption',
      'Brand',
      'MPN',
      'UPC',
      'EAN',
      'ISBN',
      'ItemSpecifics:Name1',
      'ItemSpecifics:Value1',
      'ItemSpecifics:Name2',
      'ItemSpecifics:Value2',
      'ItemSpecifics:Name3',
      'ItemSpecifics:Value3',
      'PictureURL'
    ];

    // Convert listings to CSV rows with eBay File Exchange format
    const rows = listings.map(listing => {
      const condition = listing.analysis?.condition || 'Used';
      const conditionMap: Record<string, string> = {
        'New': '1000',
        'Used': '3000',
        'Like New': '1500',
        'Very Good': '4000',
        'Good': '5000',
        'Acceptable': '6000'
      };

      return [
        'Add', // Action
        listing.ebayListing?.categoryId || '15724', // Default to Clothing category
        listing.ebayListing?.title || listing.analysis?.productName || 'Item for Sale',
        (listing.ebayListing?.description || listing.analysis?.description || 'Please see photos for details.').replace(/[\n\r]+/g, ' ').replace(/"/g, '""'),
        conditionMap[condition] || '3000', // ConditionID
        listing.pricing?.suggestedPrice || '9.99', // StartPrice
        '1', // Quantity
        'GTC', // Duration (Good Till Cancelled)
        'FixedPrice', // Format
        '', // BuyItNowPrice (empty for fixed price)
        '1', // PayPalAccepted
        '', // PayPalEmailAddress (user will fill)
        'Flat', // ShippingType
        'USPSFirstClass', // Default shipping
        '4.99', // Shipping cost
        '1', // DispatchTimeMax (1 business day)
        'ReturnsAccepted', // Returns accepted
        'MoneyBack', // Refund option
        'Days_30', // Return within 30 days
        'Buyer', // Buyer pays return shipping
        listing.analysis?.brand || '', // Brand
        listing.analysis?.model || '', // MPN
        listing.detectedCodes?.upc || '', // UPC
        '', // EAN
        '', // ISBN
        'Color', // ItemSpecific Name 1
        listing.analysis?.features?.find((f: string) => f.toLowerCase().includes('color'))?.split(':')[1]?.trim() || 'See Photos',
        'Size', // ItemSpecific Name 2
        listing.analysis?.features?.find((f: string) => f.toLowerCase().includes('size'))?.split(':')[1]?.trim() || 'See Photos',
        'Material', // ItemSpecific Name 3
        listing.analysis?.features?.find((f: string) => f.toLowerCase().includes('material'))?.split(':')[1]?.trim() || 'See Description',
        '' // PictureURL (user will add)
      ];
    });

    // Create CSV content with proper formatting
    const csvContent = [
      headers.join('\t'), // Tab-separated for eBay File Exchange
      ...rows.map(row => row.map(cell => {
        // Properly escape cells containing tabs, quotes, or newlines
        if (typeof cell === 'string' && (cell.includes('\t') || cell.includes('"') || cell.includes('\n'))) {
          return `"${cell.replace(/"/g, '""')}"`;
        }
        return cell;
      }).join('\t'))
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/tab-separated-values;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.setAttribute('href', url);
    link.setAttribute('download', `ebay-bulk-upload-${timestamp}.txt`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show success message
    const successMessage = `✅ Exported ${listings.length} listings for eBay File Exchange`;
    console.log(successMessage);
    addError(successMessage); // Note: This adds to errors array but it's actually a success message
  };

  const compressImage = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = document.createElement('img');
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Failed to get canvas context'));
            return;
          }

          // More aggressive compression - max 800px and lower quality
          const maxSize = 800; // Reduced from 1024
          let { width, height } = img;

          // Always compress if larger than maxSize
          if (width > maxSize || height > maxSize) {
            if (width > height) {
              height = (height / width) * maxSize;
              width = maxSize;
            } else {
              width = (width / height) * maxSize;
              height = maxSize;
            }
          }

          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);

          // More aggressive compression - reduced quality from 0.8 to 0.6
          let base64 = canvas.toDataURL('image/jpeg', 0.6);

          // If still too large, compress further
          let quality = 0.6;
          while (base64.length > 500000 && quality > 0.1) { // ~500KB limit
            quality -= 0.1;
            base64 = canvas.toDataURL('image/jpeg', quality);
          }

          console.log(`Compressed image: ${file.name} from ${Math.round(file.size/1024)}KB to ${Math.round(base64.length*0.75/1024)}KB (quality: ${quality})`);
          resolve(base64);
        };
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    clearErrors();
    const newImages: UploadedImage[] = [];

    // Filter out files that are too large before processing
    const validFiles = acceptedFiles.filter(file => {
      if (file.size > 25 * 1024 * 1024) { // 25MB limit
        addError(`File ${file.name} is too large (${Math.round(file.size/1024/1024)}MB). Maximum size is 25MB.`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) {
      addError('No valid files to process. Please select smaller images.');
      return;
    }

    // Process files in smaller batches to avoid memory issues
    const batchSize = 5;
    for (let i = 0; i < validFiles.length; i += batchSize) {
      const batch = validFiles.slice(i, i + batchSize);

      for (const file of batch) {
        try {
          const compressedData = await compressImage(file);

          // Double-check final size
          const finalSizeKB = Math.round(compressedData.length * 0.75 / 1024);
          if (finalSizeKB > 800) {
            addError(`${file.name} is still too large after compression (${finalSizeKB}KB). Try a smaller image.`);
            continue;
          }

          newImages.push({
            id: Math.random().toString(36).substr(2, 9),
            file,
            preview: compressedData,
            name: file.name,
            size: file.size,
            compressedData
          });
        } catch (error) {
          console.error('Error processing image:', error);
          addError(`Failed to process image ${file.name}: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }
    }

    if (newImages.length > 0) {
      setUploadedImages(prev => [...prev, ...newImages]);
      addError(`✅ Successfully processed ${newImages.length} images with compression.`);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxSize: 25 * 1024 * 1024, // Increased to 25MB for raw files (we compress them)
    maxFiles: 20 // Limit number of files per batch
  });

  const testOpenAI = async () => {
    setIsTestingOpenAI(true);
    setTestResult(null);
    clearErrors();

    try {
      const response = await fetch('/api/analyze-image', {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`API test failed: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      setTestResult(`✅ OpenAI API Working: ${result.apiTest || 'Connected successfully'}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setTestResult(`❌ OpenAI API Failed: ${errorMessage}`);
      addError(`OpenAI test failed: ${errorMessage}`);
    } finally {
      setIsTestingOpenAI(false);
    }
  };

  const processImages = async () => {
    if (uploadedImages.length === 0) {
      addError('No images to process. Please upload some images first.');
      return;
    }

    // Check total payload size before sending
    const totalSize = uploadedImages.reduce((sum, img) => sum + img.compressedData.length, 0);
    const totalSizeMB = Math.round(totalSize * 0.75 / 1024 / 1024);

    if (totalSizeMB > 10) {
      addError(`Total batch size is too large (${totalSizeMB}MB). Please process fewer images at once or use smaller files.`);
      return;
    }

    setIsProcessing(true);
    setProcessingProgress(0);
    clearErrors();
    setProcessedImages([]);
    setListings([]);
    setActiveTab("process");

    try {
      const imageDataArray = uploadedImages.map(img => img.compressedData);

      const response = await fetch('/api/batch-process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images: imageDataArray,
          autoList: false,
          priceStrategy: 'competitive'
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: response.statusText }));
        throw new Error(errorData.error || `Server error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Processing failed without specific error');
      }

      // Process the results
      const newProcessedImages: ProcessedImage[] = result.processedImages.map((img: ProcessedImage) => ({
        id: img.id,
        originalId: uploadedImages[0].id,
        items: img.detectedItems || [],
        status: img.status
      }));

      setProcessedImages(newProcessedImages);

      // Extract listings from detected items
      const allListings = newProcessedImages.flatMap(img =>
        img.detectedItems.map(item => ({
          ...item,
          imageId: img.id
        }))
      );
      setListings(allListings);

      setProcessingProgress(100);

      // Show success message if items were detected
      if (allListings.length > 0) {
        console.log(`✅ Successfully processed ${uploadedImages.length} images and detected ${allListings.length} items`);
        setActiveTab("listings");
      } else {
        addError('Processing completed but no items were detected. Try uploading clearer product images.');
      }

    } catch (error) {
      console.error('Processing error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown processing error';
      addError(`Processing failed: ${errorMessage}`);

      // Check for specific error types
      if (errorMessage.includes('413') || errorMessage.includes('Entity Too Large')) {
        addError('Images are too large. Try uploading fewer or smaller images (under 5MB each).');
      } else if (errorMessage.includes('504') || errorMessage.includes('timeout')) {
        addError('The request timed out. Try processing fewer images at once.');
      } else if (errorMessage.includes('API request failed')) {
        addError('The AI service is temporarily unavailable. Please try again in a moment.');
      }
    } finally {
      setIsProcessing(false);
      setProcessingStep(null);
    }
  };

  const removeImage = (id: string) => {
    setUploadedImages(prev => prev.filter(img => img.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Listing Made Easy
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            AI-powered eBay listing tool powered by GPT-4o Vision
          </p>
        </div>

        {/* Error Display */}
        {errors.length > 0 && (
          <div className="mb-6">
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Issues Detected</AlertTitle>
              <AlertDescription>
                <div className="space-y-1 mt-2">
                  {errors.map((error, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{error}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setErrors(prev => prev.filter((_, i) => i !== index))}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearErrors}
                  className="mt-2"
                >
                  Clear All
                </Button>
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* API Test Section */}
        <div className="mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="h-5 w-5" />
                API Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Button
                  onClick={testOpenAI}
                  disabled={isTestingOpenAI}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  {isTestingOpenAI ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <TestTube className="h-4 w-4" />
                  )}
                  Test OpenAI API
                </Button>
                {testResult && (
                  <Badge variant={testResult.includes('✅') ? 'default' : 'destructive'}>
                    {testResult}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload Photos
            </TabsTrigger>
            <TabsTrigger value="process" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Process Images
            </TabsTrigger>
            <TabsTrigger value="listings" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Generated Listings
            </TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload Product Photos</CardTitle>
                <CardDescription>
                  Drag and drop your product photos or click to browse. Images will be compressed automatically.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                    isDragActive
                      ? 'border-violet-500 bg-violet-50 dark:bg-violet-900/20'
                      : 'border-gray-300 hover:border-violet-400'
                  }`}
                >
                  <input {...getInputProps()} />
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  {isDragActive ? (
                    <p className="text-lg">Drop the files here...</p>
                  ) : (
                    <div>
                      <p className="text-lg mb-2">Drop product photos here, or click to select</p>
                      <p className="text-sm text-gray-500">
                        Supports JPEG, PNG, WebP up to 25MB per file (auto-compressed)
                      </p>
                    </div>
                  )}
                </div>

                {uploadedImages.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-4">
                      Uploaded Images ({uploadedImages.length})
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {uploadedImages.map((img) => (
                        <div key={img.id} className="relative group">
                          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                            <Image
                              src={img.preview}
                              alt={img.name}
                              width={200}
                              height={200}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <Button
                            variant="destructive"
                            size="sm"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(img.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                          <p className="mt-2 text-sm text-gray-600 truncate">
                            {img.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {(img.size / 1024).toFixed(1)}KB → Compressed
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {uploadedImages.length > 0 && (
              <Card>
                <CardContent className="pt-6">
                  <Button
                    onClick={processImages}
                    disabled={isProcessing}
                    className="w-full"
                    size="lg"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Processing {uploadedImages.length} images...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Analyze Images with AI
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Process Tab */}
          <TabsContent value="process" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Processing</CardTitle>
                <CardDescription>
                  Analyzing your product photos with GPT-4o Vision
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isProcessing ? (
                  <div className="space-y-4">
                    <Progress value={processingProgress} className="w-full" />
                    <p className="text-center text-gray-600">
                      {processingStep?.name || 'Processing images...'}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-600">
                      Click "Analyze Images with AI" to start processing
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Listings Tab */}
          <TabsContent value="listings" className="space-y-6">
            {listings.length > 0 ? (
              <>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">
                    Generated Listings ({listings.length})
                  </h2>
                  <Button onClick={exportToCSV} className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Export for eBay
                  </Button>
                </div>

                <div className="grid gap-6">
                  {listings.map((listing, index) => (
                    <Card key={listing.id}>
                      <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                          <span>{listing.ebayListing?.title || listing.analysis?.productName}</span>
                          <Badge variant="outline">
                            ${listing.pricing?.suggestedPrice || '0.00'}
                          </Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-2">Product Details</h4>
                            <div className="space-y-2 text-sm">
                              <p><strong>Brand:</strong> {listing.analysis?.brand || 'Unknown'}</p>
                              <p><strong>Condition:</strong> {listing.analysis?.condition || 'Used'}</p>
                              <p><strong>Category:</strong> {listing.analysis?.category || 'General'}</p>
                              {listing.analysis?.features && listing.analysis.features.length > 0 && (
                                <div>
                                  <strong>Features:</strong>
                                  <ul className="list-disc list-inside ml-2">
                                    {listing.analysis.features.map((feature, idx) => (
                                      <li key={idx}>{feature}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Description</h4>
                            <p className="text-sm text-gray-600 line-clamp-4">
                              {listing.ebayListing?.description || listing.analysis?.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <DollarSign className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600">
                    No listings generated yet. Upload and process some images first.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
