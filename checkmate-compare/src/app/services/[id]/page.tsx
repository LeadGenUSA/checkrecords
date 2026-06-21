import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import {
  Star,
  Check,
  X,
  ExternalLink,
  Shield,
  Clock,
  Award,
  ArrowLeft,
  Phone,
  ChevronRight,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  Users,
  Zap,
  DollarSign,
  Headphones,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services, type Service } from "@/lib/data";
import {
  ServiceSchema,
  BreadcrumbSchema,
  FAQSchema,
  OrganizationSchema,
} from "@/components/StructuredData";

const BASE_URL = "https://checkrecords.com";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = services.find((s) => s.id === id);

  if (!service) {
    return {
      title: "Service Not Found - CheckRecords",
    };
  }

  const categoryLabels = service.category
    .map((c) =>
      c === "background-check"
        ? "Background Check"
        : c === "people-search"
        ? "People Search"
        : "Tenant Screening"
    )
    .join(", ");

  return {
    title: `${service.name} Review 2025 - ${categoryLabels} | CheckRecords`,
    description: `${service.name} review: ${service.description} Starting at ${service.pricing.priceLabel}. ${service.fcraCompliant ? "FCRA Compliant." : ""} Read our in-depth analysis.`,
    keywords: `${service.name}, ${service.name} review, ${categoryLabels}, background check service, ${service.fcraCompliant ? "FCRA compliant" : "people search"}`,
  };
}

function getBadgeColor(badge: string) {
  switch (badge) {
    case "editors-choice":
      return "bg-emerald-100 text-emerald-700 border-emerald-200";
    case "best-value":
      return "bg-amber-100 text-amber-700 border-amber-200";
    case "most-popular":
      return "bg-blue-100 text-blue-700 border-blue-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

function getBadgeLabel(badge: string) {
  switch (badge) {
    case "editors-choice":
      return "Editor's Choice";
    case "best-value":
      return "Best Value";
    case "most-popular":
      return "Most Popular";
    default:
      return badge;
  }
}

function getRelatedServices(service: Service): Service[] {
  return services
    .filter(
      (s) =>
        s.id !== service.id &&
        s.category.some((c) => service.category.includes(c))
    )
    .slice(0, 3);
}

function generateServiceFAQs(service: Service) {
  const faqs = [
    {
      question: `Is ${service.name} legit?`,
      answer: `Yes, ${service.name} is a legitimate ${service.category.includes("background-check") ? "background check" : "people search"} service with ${service.reviewCount.toLocaleString()} verified user reviews and a ${service.rating}/5 rating. The company has been operating for several years and aggregates data from public records databases.`,
    },
    {
      question: `How much does ${service.name} cost?`,
      answer: `${service.name} ${service.pricing.type === "subscription" ? `offers subscription plans starting at ${service.pricing.priceLabel}` : service.pricing.type === "per-report" ? `charges per report, starting at ${service.pricing.priceLabel}` : `offers both subscription and per-report options, with pricing starting at ${service.pricing.priceLabel}`}. Pricing may vary based on the depth of the report and additional features selected.`,
    },
    {
      question: `Is ${service.name} FCRA compliant?`,
      answer: service.fcraCompliant
        ? `Yes, ${service.name} is FCRA (Fair Credit Reporting Act) compliant. This means you can legally use their reports for employment screening, tenant screening, or credit-related decisions, provided you follow proper disclosure and consent procedures.`
        : `No, ${service.name} is NOT FCRA compliant. This means you cannot use their reports for employment decisions, tenant screening, or credit-related purposes. The service is intended for personal use only, such as reconnecting with family, researching potential dates, or general curiosity.`,
    },
    {
      question: `How accurate is ${service.name}?`,
      answer: `Based on our testing and user feedback, ${service.name} has a data accuracy rating of ${service.dataAccuracy}%. Like all background check services, accuracy depends on the quality of public records in their databases. Some information may be outdated or incomplete, especially for individuals with common names or who have moved frequently.`,
    },
    {
      question: `How long does ${service.name} take to deliver results?`,
      answer: `${service.name} typically delivers results in ${service.turnaroundTime}. ${service.turnaroundTime.includes("Instant") ? "Most searches return results almost immediately, though comprehensive reports may take a few minutes to compile." : "Turnaround time may vary depending on the complexity of the search and verification requirements."}`,
    },
    {
      question: `Can I cancel my ${service.name} subscription?`,
      answer: `Yes, you can cancel your ${service.name} subscription at any time. ${service.pricing.type === "subscription" ? "Most subscriptions are billed monthly and can be cancelled before the next billing cycle. Be sure to review their cancellation policy and note that some services may require you to call customer support to cancel." : "Since this service offers per-report pricing, you only pay for the reports you need without ongoing subscription commitments."}`,
    },
  ];

  return faqs;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const service = services.find((s) => s.id === id);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service);
  const serviceFAQs = generateServiceFAQs(service);

  const categoryLabels = service.category.map((c) =>
    c === "background-check"
      ? "Background Checks"
      : c === "people-search"
      ? "People Search"
      : "Tenant Screening"
  );

  const breadcrumbItems = [
    { name: "Home", url: BASE_URL },
    { name: "Services", url: `${BASE_URL}/#services` },
    { name: service.name, url: `${BASE_URL}/services/${service.id}` },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema.org Structured Data for SEO */}
      <OrganizationSchema baseUrl={BASE_URL} />
      <ServiceSchema service={service} baseUrl={BASE_URL} />
      <BreadcrumbSchema items={breadcrumbItems} />
      <FAQSchema faqs={serviceFAQs} />

      <Header />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/#services" className="text-gray-500 hover:text-gray-700">
              Services
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900 font-medium">{service.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12">
        <div className="container mx-auto px-4">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all services
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-start gap-8">
            {/* Service Info */}
            <div className="flex-1">
              <div className="flex items-start gap-4 mb-4">
                <div className="h-20 w-20 rounded-xl bg-white flex items-center justify-center overflow-hidden flex-shrink-0">
                  <img
                    src={service.logo}
                    alt={service.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl md:text-4xl font-bold text-white">
                      {service.name}
                    </h1>
                    {service.badge && (
                      <Badge
                        className={`${getBadgeColor(service.badge)} border font-medium`}
                      >
                        <Award className="h-3 w-3 mr-1" />
                        {getBadgeLabel(service.badge)}
                      </Badge>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(service.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "fill-gray-600 text-gray-600"
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-white font-semibold">
                        {service.rating}
                      </span>
                      <span className="text-gray-400">
                        ({service.reviewCount.toLocaleString()} reviews on {service.ratingSource === "trustpilot" ? "Trustpilot" : service.ratingSource === "g2" ? "G2" : service.ratingSource === "capterra" ? "Capterra" : "Editorial"})
                      </span>
                    </div>
                    {service.fcraCompliant && (
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                        <Shield className="h-3 w-3 mr-1" />
                        FCRA Compliant
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-lg text-gray-300 mb-6">{service.description}</p>

              <div className="flex flex-wrap gap-2">
                {categoryLabels.map((label) => (
                  <Badge
                    key={label}
                    variant="outline"
                    className="text-gray-300 border-gray-600"
                  >
                    {label}
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <Card className="w-full lg:w-80 p-6 bg-white">
              <div className="text-center mb-4">
                <div className="text-sm text-gray-500 mb-1">Starting from</div>
                <div className="text-3xl font-bold text-gray-900">
                  ${service.pricing.startingPrice}
                </div>
                <div className="text-sm text-gray-500">
                  {service.pricing.type === "subscription"
                    ? "per month"
                    : service.pricing.type === "per-report"
                    ? "per report"
                    : "per month or per report"}
                </div>
              </div>

              <Button
                asChild
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-12 text-base font-semibold mb-3"
              >
                <a
                  href={service.affiliateUrl}
                  target="_blank"
                  rel="noopener sponsored"
                  className="flex items-center justify-center gap-2"
                >
                  Visit {service.name}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>

              <p className="text-xs text-gray-400 text-center mb-4">
                Affiliate link - we may earn a commission
              </p>

              <div className="space-y-3 pt-4 border-t">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Turnaround Time</span>
                  <span className="font-medium text-gray-900">
                    {service.turnaroundTime}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Data Accuracy</span>
                  <span className="font-medium text-gray-900">
                    {service.dataAccuracy}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Customer Support</span>
                  <span className="font-medium text-gray-900">
                    {service.customerSupport === "24/7"
                      ? "24/7 Support"
                      : service.customerSupport === "business-hours"
                      ? "Business Hours"
                      : "Email Only"}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Review */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid sm:grid-cols-4 gap-4">
              <Card className="p-4 text-center">
                <Zap className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <div className="text-sm text-gray-500">Speed</div>
                <div className="font-semibold text-gray-900">
                  {service.turnaroundTime}
                </div>
              </Card>
              <Card className="p-4 text-center">
                <Shield className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <div className="text-sm text-gray-500">Accuracy</div>
                <div className="font-semibold text-gray-900">
                  {service.dataAccuracy}%
                </div>
              </Card>
              <Card className="p-4 text-center">
                <DollarSign className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <div className="text-sm text-gray-500">Starting Price</div>
                <div className="font-semibold text-gray-900">
                  ${service.pricing.startingPrice}
                </div>
              </Card>
              <Card className="p-4 text-center">
                <Headphones className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
                <div className="text-sm text-gray-500">Support</div>
                <div className="font-semibold text-gray-900">
                  {service.customerSupport === "24/7" ? "24/7" : "Standard"}
                </div>
              </Card>
            </div>

            {/* Full Review */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {service.name} Review 2025
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  {service.name} is{" "}
                  {service.badge === "editors-choice"
                    ? "one of our top-rated services"
                    : service.badge === "best-value"
                    ? "an excellent value option"
                    : service.badge === "most-popular"
                    ? "one of the most popular choices"
                    : "a solid choice"}{" "}
                  for{" "}
                  {categoryLabels.join(" and ").toLowerCase()}. With a{" "}
                  {service.rating}/5 rating from{" "}
                  {service.reviewCount.toLocaleString()} verified users, it has
                  established itself as a{" "}
                  {service.rating >= 4.5 ? "highly trusted" : "reliable"} option
                  in the industry.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {service.description} The service offers{" "}
                  {service.pricing.type === "subscription"
                    ? "subscription-based pricing"
                    : service.pricing.type === "per-report"
                    ? "pay-per-report pricing"
                    : "flexible pricing options"}{" "}
                  starting at {service.pricing.priceLabel}, making it{" "}
                  {service.pricing.startingPrice < 25
                    ? "one of the more affordable options"
                    : service.pricing.startingPrice < 35
                    ? "competitively priced"
                    : "a premium option"}{" "}
                  in its category.
                </p>
                {service.fcraCompliant ? (
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Important:</strong> {service.name} is FCRA compliant,
                    which means you can legally use their reports for employment
                    screening, tenant screening, or other credit-related
                    decisions. This makes it suitable for businesses and landlords
                    who need to make hiring or housing decisions based on
                    background information.
                  </p>
                ) : (
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Note:</strong> {service.name} is designed for personal
                    use only and is NOT FCRA compliant. You cannot use their
                    reports for employment decisions, tenant screening, or
                    credit-related purposes. Common use cases include reconnecting
                    with lost family members, researching potential dates, or
                    general curiosity about public records.
                  </p>
                )}
              </div>
            </Card>

            {/* Features */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Features & Capabilities
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <Check className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Pros and Cons */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <ThumbsUp className="h-5 w-5 text-emerald-600" />
                  Pros
                </h3>
                <ul className="space-y-3">
                  {service.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{pro}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <ThumbsDown className="h-5 w-5 text-red-500" />
                  Cons
                </h3>
                <ul className="space-y-3">
                  {service.cons.map((con) => (
                    <li key={con} className="flex items-start gap-3">
                      <X className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{con}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* FCRA Notice */}
            {!service.fcraCompliant && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-800 mb-2">
                      Not for Employment or Housing Decisions
                    </h3>
                    <p className="text-sm text-amber-700">
                      {service.name} is NOT FCRA compliant and cannot be used for
                      employment screening, tenant screening, or credit-related
                      decisions. Using this service for such purposes violates
                      federal law. For FCRA-compliant options, see our recommended
                      employment and tenant screening services.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ Section */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                {serviceFAQs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="border border-gray-200 rounded-lg px-4"
                  >
                    <AccordionTrigger className="text-left font-medium text-gray-900 hover:no-underline py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Sticky CTA */}
            <div className="sticky top-24">
              <Card className="p-6 bg-emerald-50 border-emerald-200">
                <h3 className="font-bold text-gray-900 mb-3">
                  Ready to try {service.name}?
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Start your search today and get comprehensive background
                  information in minutes.
                </p>
                <Button
                  asChild
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <a
                    href={service.affiliateUrl}
                    target="_blank"
                    rel="noopener sponsored"
                    className="flex items-center justify-center gap-2"
                  >
                    Get Started
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </Card>

              {/* Related Services */}
              {relatedServices.length > 0 && (
                <Card className="p-6 mt-6">
                  <h3 className="font-bold text-gray-900 mb-4">
                    Similar Services
                  </h3>
                  <div className="space-y-4">
                    {relatedServices.map((related) => (
                      <Link
                        key={related.id}
                        href={`/services/${related.id}`}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="h-10 w-10 rounded-lg bg-white overflow-hidden flex-shrink-0">
                          <img
                            src={related.logo}
                            alt={related.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-gray-900 truncate">
                            {related.name}
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-gray-600">
                              {related.rating}
                            </span>
                            <span className="text-gray-400">•</span>
                            <span className="text-gray-600">
                              ${related.pricing.startingPrice}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                      </Link>
                    ))}
                  </div>
                </Card>
              )}

              {/* Need Help */}
              <Card className="p-6 mt-6">
                <h3 className="font-bold text-gray-900 mb-3">Need Help?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Not sure which service is right for you? Get a free
                  consultation from our screening experts.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link
                    href="/#lead-form"
                    className="flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    Get Free Consultation
                  </Link>
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Compare {service.name} with Other Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            See how {service.name} stacks up against other{" "}
            {categoryLabels[0].toLowerCase()} services in our side-by-side
            comparison.
          </p>
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Link href="/#comparison">View Full Comparison</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
