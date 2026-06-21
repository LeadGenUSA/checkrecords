import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import {
  Bot,
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  BookmarkPlus,
  ThumbsUp,
  MessageCircle,
  TrendingUp,
  Camera,
  DollarSign,
  Zap,
  BarChart3
} from "lucide-react";

export default function BlogPostPage() {
  const relatedPosts = [
    {
      title: "The Science Behind Dynamic Pricing in Reselling",
      slug: "science-dynamic-pricing",
      category: "AI Insights"
    },
    {
      title: "10 Photography Tips That Will Double Your Sales",
      slug: "photography-tips-double-sales",
      category: "Photography"
    },
    {
      title: "Building a $10K/Month Reselling Business",
      slug: "10k-month-reselling-business",
      category: "Case Studies"
    }
  ];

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
            <Link href="/blog" className="text-sm text-gray-600 hover:text-violet-600">
              <ArrowLeft className="inline mr-1 h-4 w-4" />
              Back to blog
            </Link>
            <Button size="sm" className="bg-gradient-to-r from-violet-600 to-purple-600">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      <article className="container py-16 max-w-4xl mx-auto">
        {/* Article Header */}
        <header className="mb-12">
          <div className="mb-4">
            <Badge className="bg-violet-100 text-violet-700">AI Insights</Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            How AI is Revolutionizing the Reselling Industry in 2024
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Discover how artificial intelligence is transforming online reselling, from automated photo enhancement to dynamic pricing strategies that maximize profits.
          </p>

          {/* Author and Meta */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                SC
              </div>
              <div>
                <div className="font-semibold">Sarah Chen</div>
                <div className="text-sm text-gray-600">AI Research Lead</div>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Calendar className="mr-1 h-4 w-4" />
                Dec 15, 2024
              </div>
              <div className="flex items-center">
                <Clock className="mr-1 h-4 w-4" />
                8 min read
              </div>
            </div>
          </div>

          {/* Social Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <BookmarkPlus className="mr-2 h-4 w-4" />
              Save
            </Button>
            <Button variant="outline" size="sm">
              <ThumbsUp className="mr-2 h-4 w-4" />
              127
            </Button>
            <Button variant="outline" size="sm">
              <MessageCircle className="mr-2 h-4 w-4" />
              23
            </Button>
          </div>
        </header>

        {/* Featured Image */}
        <div className="aspect-video bg-gradient-to-br from-violet-100 to-purple-100 rounded-lg flex items-center justify-center mb-12">
          <div className="text-center">
            <Bot className="h-24 w-24 text-violet-600 mx-auto mb-4" />
            <p className="text-violet-600 font-medium">AI Revolution in Reselling</p>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <p className="text-xl leading-relaxed mb-8 text-gray-700">
            The reselling industry is experiencing a seismic shift. What once required hours of manual work—photographing items, writing descriptions, researching prices, and managing listings across multiple platforms—can now be accomplished in minutes with the power of artificial intelligence.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900">The AI Transformation</h2>

          <p className="mb-6">
            In 2024, AI has moved beyond simple automation to become a sophisticated partner in the reselling process. Modern AI systems can analyze product images with human-level accuracy, understand market dynamics in real-time, and optimize listings for maximum visibility and conversion.
          </p>

          <p className="mb-8">
            This transformation isn't just about convenience—it's about competitive advantage. Sellers using AI-powered tools are reporting up to 400% increases in listing efficiency and 65% improvements in conversion rates.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900">Key AI Innovations in Reselling</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <Card className="p-6">
              <Camera className="h-8 w-8 text-violet-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Computer Vision</h3>
              <p className="text-gray-600">
                Advanced image recognition can identify products, assess condition, and even detect authenticity markers with 95%+ accuracy.
              </p>
            </Card>
            <Card className="p-6">
              <DollarSign className="h-8 w-8 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Dynamic Pricing</h3>
              <p className="text-gray-600">
                Real-time market analysis provides optimal pricing suggestions based on demand, competition, and historical sales data.
              </p>
            </Card>
            <Card className="p-6">
              <Zap className="h-8 w-8 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Auto-Optimization</h3>
              <p className="text-gray-600">
                AI continuously optimizes listings across platforms, adjusting titles, descriptions, and keywords for maximum visibility.
              </p>
            </Card>
            <Card className="p-6">
              <BarChart3 className="h-8 w-8 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Predictive Analytics</h3>
              <p className="text-gray-600">
                Machine learning models predict market trends, seasonal demand, and optimal listing timing for better sales outcomes.
              </p>
            </Card>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900">Real-World Impact</h2>

          <blockquote className="border-l-4 border-violet-600 pl-6 py-4 my-8 bg-violet-50 rounded-r-lg">
            <p className="text-lg italic mb-4">
              "Better Lister AI has completely transformed my business. What used to take me 3 hours now takes 20 minutes. I've increased my listing volume by 400% and my sales have followed suit."
            </p>
            <footer className="text-violet-600 font-semibold">— Sarah Chen, Fashion Reseller</footer>
          </blockquote>

          <p className="mb-6">
            The numbers speak for themselves. Sellers using AI-powered listing tools are seeing dramatic improvements across key metrics:
          </p>

          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li><strong>89% reduction</strong> in time spent per listing</li>
            <li><strong>65% increase</strong> in conversion rates</li>
            <li><strong>43% higher</strong> average sale prices</li>
            <li><strong>78% more</strong> listings created per week</li>
          </ul>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900">The Future of AI in Reselling</h2>

          <p className="mb-6">
            We're only scratching the surface of what's possible. Emerging AI capabilities include:
          </p>

          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Augmented reality try-on experiences for fashion items</li>
            <li>Automated customer service and negotiation</li>
            <li>Predictive inventory management</li>
            <li>Cross-border market expansion with automatic localization</li>
          </ul>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900">Getting Started with AI</h2>

          <p className="mb-6">
            The key to succeeding with AI in reselling is choosing the right tools and understanding how to leverage them effectively. Look for platforms that offer:
          </p>

          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Advanced computer vision for accurate item identification</li>
            <li>Real-time market data integration</li>
            <li>Multi-platform optimization</li>
            <li>Comprehensive analytics and insights</li>
            <li>Continuous learning and improvement</li>
          </ul>

          <p className="mb-8">
            The reselling industry will never be the same. Those who embrace AI now will have a significant advantage over competitors still doing things the old way. The question isn't whether AI will transform reselling—it's whether you'll be part of that transformation.
          </p>

          <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg p-8 text-white text-center my-12">
            <h3 className="text-2xl font-bold mb-4">Ready to Experience AI-Powered Reselling?</h3>
            <p className="text-violet-100 mb-6">
              Join thousands of sellers who are already using Better Lister AI to transform their business.
            </p>
            <Button size="lg" variant="secondary" className="bg-white text-violet-600 hover:bg-gray-100">
              Start Your Free Trial
            </Button>
          </div>
        </div>

        <Separator className="my-12" />

        {/* Author Bio */}
        <div className="bg-gray-50 rounded-lg p-8">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
              SC
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Sarah Chen</h3>
              <p className="text-gray-600 mb-4">
                Sarah is the AI Research Lead at Better Lister AI, where she focuses on developing cutting-edge machine learning models for the reselling industry. With over 8 years of experience in AI and e-commerce, she's passionate about making advanced technology accessible to everyday sellers.
              </p>
              <Button variant="outline" size="sm">
                Follow Sarah
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        {/* Related Articles */}
        <div>
          <h3 className="text-2xl font-bold mb-8">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((post, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-gray-100 text-gray-700">{post.category}</Badge>
                  <h4 className="font-semibold mb-2 leading-tight">
                    <Link href={`/blog/${post.slug}`} className="hover:text-violet-600 transition-colors">
                      {post.title}
                    </Link>
                  </h4>
                  <Button variant="ghost" size="sm" className="p-0 h-auto" asChild>
                    <Link href={`/blog/${post.slug}`}>
                      Read More →
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
