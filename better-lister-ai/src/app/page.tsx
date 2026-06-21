import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from "next/link";
import { Sparkles,
  Zap,
  Camera,
  DollarSign,
  BarChart3,
  Layers,
  Clock,
  TrendingUp,
  CheckCircle,
  Star,
  ArrowRight,
  Globe,
  Smartphone,
  Bot
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-purple-600">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Listing Made Easy
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/dashboard" className="text-sm font-medium hover:text-violet-600 transition-colors">Dashboard</Link>
            <a href="#features" className="text-sm font-medium hover:text-violet-600 transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium hover:text-violet-600 transition-colors">Pricing</a>
            <Link href="/compare" className="text-sm font-medium hover:text-violet-600 transition-colors">Compare</Link>
            <Link href="/blog" className="text-sm font-medium hover:text-violet-600 transition-colors">Blog</Link>
            <Link href="/login">
              <Button variant="outline" size="sm">Sign In</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                Start Processing
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-100/20 via-transparent to-purple-100/20" />
        <div className="container relative">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-violet-100 text-violet-700 hover:bg-violet-200">
              <Sparkles className="mr-1 h-3 w-3" />
              Next-Generation AI Listing Platform
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Batch Upload Photos,{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Auto-List Everything
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              Upload photos, AI detects items, reads SKUs, generates perfect eBay titles & descriptions, researches pricing, and lists everything live. One button does it all.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-8 py-4">
                  Start Processing Photos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="px-8 py-4">
                Watch Demo
              </Button>
            </div>
            <div className="mt-12 flex items-center justify-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                No credit card required
              </div>
              <div className="flex items-center">
                <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                14-day free trial
              </div>
              <div className="flex items-center">
                <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                Cancel anytime
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Support */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">List Everywhere, Manage from One Place</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Cross-platform listing across all major marketplaces with intelligent optimization for each platform
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {["eBay", "Mercari", "Facebook", "Poshmark", "Depop", "Vinted"].map((platform) => (
              <div key={platform} className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Globe className="h-6 w-6 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-600">{platform}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Statistics */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Trusted by Thousands of Sellers</h2>
            <p className="text-violet-100 max-w-2xl mx-auto">
              Join the growing community of resellers who have transformed their business with Better Lister AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">50K+</div>
              <div className="text-violet-100">Active Users</div>
              <div className="text-sm text-violet-200 mt-1">And growing every day</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">2.3M+</div>
              <div className="text-violet-100">Listings Created</div>
              <div className="text-sm text-violet-200 mt-1">Across all platforms</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">89%</div>
              <div className="text-violet-100">Time Saved</div>
              <div className="text-sm text-violet-200 mt-1">On average per listing</div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">$47M+</div>
              <div className="text-violet-100">Sales Generated</div>
              <div className="text-sm text-violet-200 mt-1">By our users</div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-6 bg-white/10 backdrop-blur-sm rounded-full px-8 py-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Live activity</span>
              </div>
              <div className="text-sm">
                <span className="font-semibold">127 listings</span> created in the last hour
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features */}
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-violet-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Advanced AI Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the most sophisticated AI-powered listing tools available
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-violet-100 rounded-lg">
                    <Camera className="h-6 w-6 text-violet-600" />
                  </div>
                  <CardTitle className="text-xl">Smart Photo Analysis</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Advanced computer vision analyzes your photos to automatically identify items, extract details, and optimize image quality.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Multi-angle photo support
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Automatic background removal
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Quality enhancement
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">Dynamic Pricing AI</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Real-time market analysis provides optimal pricing suggestions based on current trends, competition, and demand.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Market trend analysis
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Competitor price tracking
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Demand forecasting
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Zap className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">Bulk Operations</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Process hundreds of listings simultaneously with our advanced bulk processing engine and queue management.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Batch photo processing
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Template management
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Scheduled publishing
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle className="text-xl">Analytics Dashboard</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Comprehensive analytics track performance across all platforms with actionable insights and recommendations.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Sales performance tracking
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    ROI optimization
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Trend predictions
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Layers className="h-6 w-6 text-orange-600" />
                  </div>
                  <CardTitle className="text-xl">SEO Optimization</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  AI-powered SEO optimization ensures your listings rank higher in search results across all platforms.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Keyword optimization
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Title enhancement
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Description formatting
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <Smartphone className="h-6 w-6 text-red-600" />
                  </div>
                  <CardTitle className="text-xl">Mobile-First Design</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Progressive web app works seamlessly on any device with offline capabilities and native app feel.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Offline functionality
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Camera integration
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    Push notifications
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Time Savings Calculator */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Calculate Your Time Savings</h2>
              <p className="text-gray-600">
                See how much time Better Lister AI can save you compared to manual listing
              </p>
            </div>

            <Card className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Your Current Process</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Listings per week</label>
                      <Input type="number" placeholder="10" className="w-full" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Minutes per listing</label>
                      <Input type="number" placeholder="15" className="w-full" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Platforms you list on</label>
                      <Input type="number" placeholder="3" className="w-full" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Time Savings Results</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                      <span className="font-medium">Time saved per week:</span>
                      <span className="text-green-600 font-bold">8.5 hours</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                      <span className="font-medium">Time saved per month:</span>
                      <span className="text-blue-600 font-bold">34 hours</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                      <span className="font-medium">Time saved per year:</span>
                      <span className="text-purple-600 font-bold">408 hours</span>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-violet-50 rounded-lg">
                    <p className="text-sm text-violet-700">
                      <strong>That's equivalent to 10+ work weeks!</strong> Time you can spend sourcing new inventory or growing your business.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section id="demo" className="py-20 bg-gradient-to-br from-violet-50 to-purple-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">See Better Lister AI in Action</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Watch how our AI transforms a simple photo into a complete, professional listing across multiple platforms
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="photo" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="photo">1. Upload Photo</TabsTrigger>
                <TabsTrigger value="analysis">2. AI Analysis</TabsTrigger>
                <TabsTrigger value="listing">3. Generate Listing</TabsTrigger>
                <TabsTrigger value="publish">4. Multi-Platform</TabsTrigger>
              </TabsList>

              <TabsContent value="photo" className="space-y-4">
                <Card className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Upload Your Item Photo</h3>
                      <p className="text-gray-600 mb-6">
                        Simply drag and drop or click to upload photos of your item. Our AI works best with clear, well-lit images.
                      </p>
                      <div className="border-2 border-dashed border-violet-300 rounded-lg p-8 text-center bg-violet-50/50">
                        <Camera className="h-12 w-12 text-violet-600 mx-auto mb-4" />
                        <p className="text-violet-600 font-medium">Drop your photos here or click to browse</p>
                        <p className="text-sm text-gray-500 mt-2">Supports JPG, PNG, HEIC up to 10MB</p>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Camera className="h-8 w-8 text-violet-600" />
                          </div>
                          <p className="text-gray-500">Preview will appear here</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="analysis" className="space-y-4">
                <Card className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">AI Photo Analysis</h3>
                      <p className="text-gray-600 mb-6">
                        Our advanced computer vision AI analyzes your photo to identify the item, extract key details, and determine optimal pricing.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <span className="text-sm">Item identification: Vintage Louis Vuitton Handbag</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <span className="text-sm">Condition assessment: Good with minor wear</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <span className="text-sm">Background removal: Complete</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <span className="text-sm">Market analysis: $285-$350 range</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="aspect-square bg-gradient-to-br from-purple-100 to-violet-100 rounded-lg flex items-center justify-center relative">
                        <div className="absolute top-4 right-4">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                        </div>
                        <div className="text-center">
                          <Bot className="h-16 w-16 text-violet-600 mx-auto mb-3" />
                          <p className="text-violet-600 font-medium">AI Analysis Complete</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="listing" className="space-y-4">
                <Card className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Generated Listing Content</h3>
                      <p className="text-gray-600 mb-6">
                        AI creates optimized titles, descriptions, and pricing for maximum visibility and sales.
                      </p>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Generated Title</label>
                          <div className="p-3 bg-gray-50 rounded-lg text-sm">
                            "Authentic Vintage Louis Vuitton Speedy 30 Handbag - Monogram Canvas"
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Suggested Price</label>
                          <div className="p-3 bg-green-50 rounded-lg text-sm font-semibold text-green-700">
                            $295.00 (Based on current market trends)
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Category & Tags</label>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">Luxury Handbags</Badge>
                            <Badge variant="secondary">Louis Vuitton</Badge>
                            <Badge variant="secondary">Vintage</Badge>
                            <Badge variant="secondary">Authentic</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <h4 className="font-medium mb-3">Generated Description</h4>
                      <div className="text-sm text-gray-600 space-y-2">
                        <p>Beautiful vintage Louis Vuitton Speedy 30 in classic monogram canvas. This iconic handbag features:</p>
                        <ul className="list-disc list-inside space-y-1 ml-2">
                          <li>Authentic monogram canvas exterior</li>
                          <li>Natural vachetta leather trim and handles</li>
                          <li>Brass hardware with natural patina</li>
                          <li>Spacious interior with alcantara lining</li>
                          <li>Date code: SP0021 (Made in France, 2001)</li>
                        </ul>
                        <p className="font-medium">Condition: Good with signs of gentle use consistent with age. Minor wear on corners and handles showing beautiful patina.</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="publish" className="space-y-4">
                <Card className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-semibold mb-4">Publish Across All Platforms</h3>
                    <p className="text-gray-600">
                      With one click, your listing is automatically optimized and published across all your connected platforms
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { platform: "eBay", status: "Published", time: "2 min ago", price: "$295.00" },
                      { platform: "Mercari", status: "Published", time: "2 min ago", price: "$285.00" },
                      { platform: "Facebook", status: "Publishing...", time: "In progress", price: "$290.00" }
                    ].map((item) => (
                      <Card key={item.platform} className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{item.platform}</h4>
                          <Badge variant={item.status === "Published" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex justify-between">
                            <span>Price:</span>
                            <span className="font-medium">{item.price}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Status:</span>
                            <span>{item.time}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the plan that fits your business. Upgrade or downgrade at any time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 relative">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Starter</h3>
                <p className="text-gray-600 mb-6">Perfect for casual sellers</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$19</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <Link href="/signup">
                  <Button variant="outline" className="w-full mb-6">Start Free Trial</Button>
                </Link>
                <div className="space-y-3 text-left">
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">50 listings per month</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">3 marketplace platforms</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Basic photo editing</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Email support</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 relative border-violet-200 shadow-lg">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-violet-600 text-white">Most Popular</Badge>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Professional</h3>
                <p className="text-gray-600 mb-6">For serious resellers</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$49</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <Link href="/signup">
                  <Button className="w-full mb-6 bg-gradient-to-r from-violet-600 to-purple-600">Start Free Trial</Button>
                </Link>
                <div className="space-y-3 text-left">
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">500 listings per month</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">All marketplace platforms</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Advanced photo editing</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Bulk operations</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Analytics dashboard</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Priority support</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 relative">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                <p className="text-gray-600 mb-6">For large-scale operations</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$149</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <Button variant="outline" className="w-full mb-6">Contact Sales</Button>
                <div className="space-y-3 text-left">
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Unlimited listings</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">All platforms + custom</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Team collaboration</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Custom integrations</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">Advanced analytics</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                    <span className="text-sm">24/7 phone support</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-violet-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Trusted by Top Resellers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See why thousands of sellers choose Better Lister AI to grow their business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Fashion Reseller",
                avatar: "SC",
                content: "Better Lister AI has completely transformed my business. What used to take me 3 hours now takes 20 minutes. I've increased my listing volume by 400% and my sales have followed suit.",
                rating: 5
              },
              {
                name: "Mike Rodriguez",
                role: "Electronics Specialist",
                avatar: "MR",
                content: "The AI's ability to identify technical specifications and suggest optimal pricing is incredible. My conversion rate has increased by 65% since I started using the platform.",
                rating: 5
              },
              {
                name: "Emma Thompson",
                role: "Vintage Dealer",
                avatar: "ET",
                content: "As someone who deals with unique vintage pieces, I was skeptical about AI. But Better Lister AI's analysis of my items is surprisingly accurate and the SEO optimization has boosted my visibility significantly.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600">{testimonial.content}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about Better Lister AI
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">How accurate is the AI photo analysis?</AccordionTrigger>
                <AccordionContent>
                  Our AI photo analysis has been trained on millions of product images and achieves 95%+ accuracy in item identification. For common items like electronics, clothing, and home goods, the accuracy is even higher. The AI can identify brands, models, conditions, and even detect authenticity markers for luxury items.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">Which marketplaces are supported?</AccordionTrigger>
                <AccordionContent>
                  Currently, we support eBay, Mercari, Facebook Marketplace, Poshmark, Depop, and Vinted. We're constantly adding new platforms based on user demand. Each platform has its own optimization rules that our AI follows to maximize your listing's visibility and appeal.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left">How does the pricing AI work?</AccordionTrigger>
                <AccordionContent>
                  Our pricing AI analyzes real-time market data from multiple sources including completed sales, current listings, market trends, and seasonal demand patterns. It considers factors like item condition, brand popularity, rarity, and current market sentiment to suggest optimal pricing that balances quick sales with maximum profit.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left">Can I edit the AI-generated content?</AccordionTrigger>
                <AccordionContent>
                  Absolutely! All AI-generated titles, descriptions, and pricing are fully editable. You can use our suggestions as a starting point and customize them to match your brand voice or add specific details. The AI learns from your edits to provide better suggestions over time.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left">Is there a mobile app?</AccordionTrigger>
                <AccordionContent>
                  Better Lister AI is a Progressive Web App (PWA) that works seamlessly on any device. You can install it on your mobile device for a native app experience, complete with camera integration, offline functionality, and push notifications. No separate app store download required.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger className="text-left">What about data security and privacy?</AccordionTrigger>
                <AccordionContent>
                  We take data security seriously. All your data is encrypted in transit and at rest. We never sell your personal information or listing data to third parties. Your photos and listings are stored securely in SOC 2 compliant data centers, and you maintain full ownership of your content.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger className="text-left">How does bulk listing work?</AccordionTrigger>
                <AccordionContent>
                  Our bulk listing feature allows you to upload multiple photos at once and process them in batches. The AI analyzes each item simultaneously and creates optimized listings for all of them. You can review and edit each listing before publishing, and even schedule them to go live at optimal times across different platforms.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8">
                <AccordionTrigger className="text-left">What if I'm not satisfied with the service?</AccordionTrigger>
                <AccordionContent>
                  We offer a 14-day free trial so you can test all features risk-free. If you're not completely satisfied within the first 30 days of your paid subscription, we'll provide a full refund. You can also cancel your subscription at any time without any cancellation fees.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-purple-600">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">Better Lister AI</span>
              </div>
              <p className="text-gray-400">
                The most advanced AI-powered listing platform for modern resellers.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Demo</a></li>
                <li><a href="/api" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/help" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="/status" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="/community" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="/careers" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 Better Lister AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
