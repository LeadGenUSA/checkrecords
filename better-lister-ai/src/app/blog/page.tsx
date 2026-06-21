import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import {
  Bot,
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Search,
  TrendingUp,
  Lightbulb,
  Target,
  Zap,
  BarChart3,
  Camera
} from "lucide-react";

export default function BlogPage() {
  const featuredPost = {
    title: "How AI is Revolutionizing the Reselling Industry in 2024",
    excerpt: "Discover how artificial intelligence is transforming online reselling, from automated photo enhancement to dynamic pricing strategies that maximize profits.",
    author: "Sarah Chen",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    category: "AI Insights",
    image: "/api/placeholder/600/300",
    slug: "ai-revolutionizing-reselling-2024"
  };

  const categories = [
    { name: "AI Insights", count: 12, icon: <Bot className="h-4 w-4" /> },
    { name: "Reselling Tips", count: 18, icon: <Lightbulb className="h-4 w-4" /> },
    { name: "Market Trends", count: 8, icon: <TrendingUp className="h-4 w-4" /> },
    { name: "Case Studies", count: 6, icon: <BarChart3 className="h-4 w-4" /> },
    { name: "Photography", count: 9, icon: <Camera className="h-4 w-4" /> },
    { name: "Pricing Strategy", count: 11, icon: <Target className="h-4 w-4" /> }
  ];

  const blogPosts = [
    {
      title: "10 Photography Tips That Will Double Your Sales",
      excerpt: "Master the art of product photography with these proven techniques that successful resellers use to make their items irresistible.",
      author: "Mike Rodriguez",
      date: "Dec 12, 2024",
      readTime: "6 min read",
      category: "Photography",
      slug: "photography-tips-double-sales"
    },
    {
      title: "The Science Behind Dynamic Pricing in Reselling",
      excerpt: "Learn how AI-powered pricing algorithms analyze market data to help you price items for maximum profit and quick sales.",
      author: "Emma Thompson",
      date: "Dec 10, 2024",
      readTime: "7 min read",
      category: "AI Insights",
      slug: "science-dynamic-pricing"
    },
    {
      title: "Building a $10K/Month Reselling Business: A Step-by-Step Guide",
      excerpt: "From sourcing to scaling, discover the exact strategies used by top resellers to build six-figure businesses.",
      author: "James Wilson",
      date: "Dec 8, 2024",
      readTime: "12 min read",
      category: "Case Studies",
      slug: "10k-month-reselling-business"
    },
    {
      title: "Cross-Platform Listing: Why You're Leaving Money on the Table",
      excerpt: "Maximize your reach and sales by listing on multiple platforms. Here's how to do it efficiently without burning out.",
      author: "Lisa Park",
      date: "Dec 5, 2024",
      readTime: "5 min read",
      category: "Reselling Tips",
      slug: "cross-platform-listing-strategy"
    },
    {
      title: "Market Trends Report: What's Hot in Reselling for 2025",
      excerpt: "Get ahead of the competition with our comprehensive analysis of emerging trends and profitable niches for the coming year.",
      author: "David Kim",
      date: "Dec 3, 2024",
      readTime: "9 min read",
      category: "Market Trends",
      slug: "market-trends-2025"
    },
    {
      title: "From Hobby to Business: When to Scale Your Reselling Operation",
      excerpt: "Recognize the signs that it's time to level up your reselling game and learn the systems that enable sustainable growth.",
      author: "Amanda Foster",
      date: "Nov 28, 2024",
      readTime: "8 min read",
      category: "Reselling Tips",
      slug: "hobby-to-business-scaling"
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
            <Lightbulb className="mr-1 h-3 w-3" />
            Reselling Insights
          </Badge>
          <h1 className="text-4xl font-bold mb-4">
            Better Lister AI{" "}
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Blog
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert insights, tips, and strategies to help you succeed in the reselling business
          </p>

          {/* Search */}
          <div className="mt-8 max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search articles..."
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Post */}
            <Card className="mb-12 overflow-hidden shadow-lg">
              <div className="aspect-video bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center">
                <div className="text-center">
                  <Bot className="h-16 w-16 text-violet-600 mx-auto mb-4" />
                  <p className="text-violet-600 font-medium">Featured Article</p>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Badge className="bg-violet-100 text-violet-700">{featuredPost.category}</Badge>
                  <Badge variant="outline">Featured</Badge>
                </div>
                <CardTitle className="text-2xl mb-3">
                  <Link href={`/blog/${featuredPost.slug}`} className="hover:text-violet-600 transition-colors">
                    {featuredPost.title}
                  </Link>
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {featuredPost.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <User className="mr-1 h-4 w-4" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="mr-1 h-4 w-4" />
                      {featuredPost.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1 h-4 w-4" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/blog/${featuredPost.slug}`}>
                      Read More
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Recent Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogPosts.map((post, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <Badge className="w-fit mb-2 bg-gray-100 text-gray-700">{post.category}</Badge>
                      <CardTitle className="text-lg leading-tight">
                        <Link href={`/blog/${post.slug}`} className="hover:text-violet-600 transition-colors">
                          {post.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-3">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.date}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Articles
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((category, index) => (
                  <Link
                    key={index}
                    href={`/blog/category/${category.name.toLowerCase().replace(' ', '-')}`}
                    className="flex items-center justify-between p-2 rounded hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      {category.icon}
                      <span>{category.name}</span>
                    </div>
                    <Badge variant="secondary">{category.count}</Badge>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-gradient-to-br from-violet-50 to-purple-50 border-violet-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="mr-2 h-5 w-5 text-violet-600" />
                  Stay Updated
                </CardTitle>
                <CardDescription>
                  Get the latest reselling tips and AI insights delivered to your inbox.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Input placeholder="Enter your email" type="email" />
                  <Button className="w-full bg-gradient-to-r from-violet-600 to-purple-600">
                    Subscribe
                  </Button>
                  <p className="text-xs text-gray-600 text-center">
                    No spam. Unsubscribe at any time.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Popular Posts */}
            <Card>
              <CardHeader>
                <CardTitle>Popular This Month</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {blogPosts.slice(0, 3).map((post, index) => (
                  <div key={index} className="border-b last:border-b-0 pb-4 last:pb-0">
                    <Link href={`/blog/${post.slug}`} className="block hover:text-violet-600 transition-colors">
                      <h4 className="font-medium text-sm leading-tight mb-1">{post.title}</h4>
                      <div className="text-xs text-gray-600 flex items-center space-x-2">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                    </Link>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
