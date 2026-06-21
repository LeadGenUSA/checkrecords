import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  CheckCircle,
  X,
  Bot,
  ArrowLeft,
  Crown,
  Zap,
  DollarSign,
  Clock,
  Users,
  Star
} from "lucide-react";

export default function ComparePage() {
  const features = [
    {
      category: "AI Capabilities",
      items: [
        {
          feature: "Advanced Photo Analysis",
          betterLister: "GPT-4 Vision + Custom Models",
          easyLister: "Basic Image Recognition",
          competitor1: "Limited AI",
          competitor2: "Manual Only"
        },
        {
          feature: "Dynamic Pricing AI",
          betterLister: "Real-time Market Analysis",
          easyLister: "Basic Price Suggestions",
          competitor1: "No AI Pricing",
          competitor2: "Manual Pricing"
        },
        {
          feature: "SEO Optimization",
          betterLister: "AI-Powered Keywords",
          easyLister: "Basic SEO",
          competitor1: "No SEO",
          competitor2: "Manual SEO"
        }
      ]
    },
    {
      category: "Platform Support",
      items: [
        {
          feature: "Supported Marketplaces",
          betterLister: "6+ Platforms",
          easyLister: "eBay Only",
          competitor1: "3 Platforms",
          competitor2: "2 Platforms"
        },
        {
          feature: "Cross-platform Optimization",
          betterLister: "Platform-specific AI",
          easyLister: "One-size-fits-all",
          competitor1: "Limited",
          competitor2: "No"
        },
        {
          feature: "Bulk Operations",
          betterLister: "Unlimited Bulk",
          easyLister: "Limited Bulk",
          competitor1: "No Bulk",
          competitor2: "No Bulk"
        }
      ]
    },
    {
      category: "User Experience",
      items: [
        {
          feature: "Mobile App",
          betterLister: "PWA + Native Feel",
          easyLister: "Web Only",
          competitor1: "Basic Mobile",
          competitor2: "Desktop Only"
        },
        {
          feature: "Analytics Dashboard",
          betterLister: "Advanced Analytics",
          easyLister: "Basic Stats",
          competitor1: "Limited Analytics",
          competitor2: "No Analytics"
        },
        {
          feature: "Customer Support",
          betterLister: "24/7 Chat + Phone",
          easyLister: "Email Only",
          competitor1: "Business Hours",
          competitor2: "Limited Support"
        }
      ]
    }
  ];

  const competitors = [
    {
      name: "Better Lister AI",
      logo: <Bot className="h-8 w-8 text-violet-600" />,
      price: "$49/mo",
      badge: "Recommended",
      badgeColor: "bg-violet-600",
      features: true,
      color: "border-violet-200 bg-violet-50/50"
    },
    {
      name: "Easy Lister AI",
      logo: <div className="h-8 w-8 bg-blue-100 rounded flex items-center justify-center text-blue-600 font-semibold text-sm">EL</div>,
      price: "$39/mo",
      badge: null,
      features: "limited",
      color: "border-gray-200"
    },
    {
      name: "List Perfectly",
      logo: <div className="h-8 w-8 bg-green-100 rounded flex items-center justify-center text-green-600 font-semibold text-sm">LP</div>,
      price: "$29/mo",
      badge: null,
      features: "basic",
      color: "border-gray-200"
    },
    {
      name: "CrossList",
      logo: <div className="h-8 w-8 bg-orange-100 rounded flex items-center justify-center text-orange-600 font-semibold text-sm">CL</div>,
      price: "$35/mo",
      badge: null,
      features: false,
      color: "border-gray-200"
    }
  ];

  const getFeatureIcon = (value: string | boolean, isOurs?: boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <CheckCircle className={`h-5 w-5 ${isOurs ? 'text-violet-600' : 'text-green-500'}`} />
      ) : (
        <X className="h-5 w-5 text-red-500" />
      );
    }

    if (value.includes("No") || value.includes("Manual Only") || value.includes("Desktop Only")) {
      return <X className="h-5 w-5 text-red-500" />;
    }

    if (value.includes("Limited") || value.includes("Basic")) {
      return <div className="h-5 w-5 rounded-full bg-yellow-100 flex items-center justify-center">
        <div className="h-2 w-2 bg-yellow-500 rounded-full" />
      </div>;
    }

    return <CheckCircle className={`h-5 w-5 ${isOurs ? 'text-violet-600' : 'text-green-500'}`} />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-purple-600">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Better Lister AI
            </span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-sm text-gray-600 hover:text-violet-600">
              <ArrowLeft className="inline mr-1 h-4 w-4" />
              Back to home
            </Link>
            <Button size="sm" className="bg-gradient-to-r from-violet-600 to-purple-600">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      <div className="container py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-violet-100 text-violet-700">
            <Crown className="mr-1 h-3 w-3" />
            Feature Comparison
          </Badge>
          <h1 className="text-4xl font-bold mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Better Lister AI?
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we compare to other listing tools and why thousands of sellers trust Better Lister AI
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card className="text-center p-6 border-violet-200 bg-violet-50/50">
            <Star className="h-8 w-8 text-violet-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-violet-600">4.9/5</div>
            <div className="text-sm text-gray-600">User Rating</div>
          </Card>
          <Card className="text-center p-6">
            <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">50K+</div>
            <div className="text-sm text-gray-600">Active Users</div>
          </Card>
          <Card className="text-center p-6">
            <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">89%</div>
            <div className="text-sm text-gray-600">Time Saved</div>
          </Card>
          <Card className="text-center p-6">
            <DollarSign className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">$47M+</div>
            <div className="text-sm text-gray-600">Sales Generated</div>
          </Card>
        </div>

        {/* Comparison Table */}
        <Card className="overflow-hidden shadow-xl">
          <CardHeader className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
            <CardTitle className="text-2xl text-center">Feature Comparison</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Header Row */}
            <div className="grid grid-cols-5 gap-0 border-b bg-gray-50">
              <div className="p-4 font-semibold">Features</div>
              {competitors.map((competitor, index) => (
                <div key={index} className={`p-4 text-center ${competitor.color} border-l`}>
                  <div className="flex items-center justify-center mb-2">
                    {competitor.logo}
                  </div>
                  <div className="font-semibold text-sm">{competitor.name}</div>
                  <div className="text-lg font-bold mt-1">{competitor.price}</div>
                  {competitor.badge && (
                    <Badge className={`mt-2 ${competitor.badgeColor} text-white text-xs`}>
                      {competitor.badge}
                    </Badge>
                  )}
                </div>
              ))}
            </div>

            {/* Feature Rows */}
            {features.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="bg-gray-100 p-4 font-semibold text-gray-800 border-b">
                  {category.category}
                </div>
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="grid grid-cols-5 gap-0 border-b hover:bg-gray-50">
                    <div className="p-4 font-medium">{item.feature}</div>
                    <div className="p-4 border-l bg-violet-50/30">
                      <div className="flex items-center space-x-2">
                        {getFeatureIcon(item.betterLister, true)}
                        <span className="text-sm font-medium">{item.betterLister}</span>
                      </div>
                    </div>
                    <div className="p-4 border-l">
                      <div className="flex items-center space-x-2">
                        {getFeatureIcon(item.easyLister)}
                        <span className="text-sm">{item.easyLister}</span>
                      </div>
                    </div>
                    <div className="p-4 border-l">
                      <div className="flex items-center space-x-2">
                        {getFeatureIcon(item.competitor1)}
                        <span className="text-sm">{item.competitor1}</span>
                      </div>
                    </div>
                    <div className="p-4 border-l">
                      <div className="flex items-center space-x-2">
                        {getFeatureIcon(item.competitor2)}
                        <span className="text-sm">{item.competitor2}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Key Advantages */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Why Better Lister AI Stands Out</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50">
              <Zap className="h-12 w-12 text-violet-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Next-Gen AI Technology</h3>
              <p className="text-gray-600">
                Powered by GPT-4 Vision and custom machine learning models, delivering 95%+ accuracy in item identification and market analysis.
              </p>
            </Card>
            <Card className="p-6 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
              <Users className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Proven Track Record</h3>
              <p className="text-gray-600">
                Trusted by 50,000+ sellers who have generated over $47M in sales, with an average 400% increase in listing efficiency.
              </p>
            </Card>
            <Card className="p-6 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50">
              <Crown className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Enterprise-Grade Features</h3>
              <p className="text-gray-600">
                Advanced analytics, bulk operations, team collaboration, and 24/7 support that scales with your business growth.
              </p>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Switch?</h2>
            <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
              Join thousands of sellers who've made the smart choice. Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-violet-600 hover:bg-gray-100">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Schedule Demo
              </Button>
            </div>
            <p className="text-sm text-violet-200 mt-4">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
