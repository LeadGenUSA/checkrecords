import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { ComparisonTable } from "@/components/ComparisonTable";
import { LeadForm } from "@/components/LeadForm";
import { FAQ } from "@/components/FAQ";
import { HowItWorks } from "@/components/HowItWorks";
import { CategoryCard } from "@/components/CategoryCard";
import { Disclaimer, AffiliateDisclosure } from "@/components/Disclaimer";
import { Footer } from "@/components/Footer";
import { services, categories, faqs } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Users, Home as HomeIcon } from "lucide-react";
import {
  OrganizationSchema,
  WebSiteSchema,
  ServiceListSchema,
  FAQSchema,
  LocalBusinessSchema,
} from "@/components/StructuredData";

const BASE_URL = "https://checkrecords.com";

export default function Home() {
  const backgroundCheckServices = services.filter((s) =>
    s.category.includes("background-check")
  );
  const peopleSearchServices = services.filter((s) =>
    s.category.includes("people-search")
  );
  const tenantScreeningServices = services.filter((s) =>
    s.category.includes("tenant-screening")
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Schema.org Structured Data for SEO */}
      <OrganizationSchema baseUrl={BASE_URL} />
      <WebSiteSchema baseUrl={BASE_URL} />
      <ServiceListSchema services={services} baseUrl={BASE_URL} />
      <FAQSchema faqs={faqs} />
      <LocalBusinessSchema baseUrl={BASE_URL} />

      <Header />
      <Hero />

      {/* Categories Section */}
      <section className="py-16 bg-gray-50" id="categories">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Browse by Category
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find the right service for your specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                id={category.id}
                name={category.name}
                description={category.description}
                icon={category.icon}
                serviceCount={
                  services.filter((s) =>
                    s.category.includes(category.id as "background-check" | "people-search" | "tenant-screening")
                  ).length
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16" id="how-it-works">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              How It Works
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Finding the right background check service is easy with CheckRecords
            </p>
          </div>
          <HowItWorks />
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <Disclaimer />
        </div>
      </section>

      {/* Services Comparison */}
      <section className="py-16 bg-gray-50" id="services">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Compare Top Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              In-depth reviews and ratings of the most popular background check,
              people search, and tenant screening services
            </p>
          </div>

          <Tabs defaultValue="all" className="max-w-6xl mx-auto">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent">
              <TabsTrigger
                value="all"
                className="px-5 py-2.5 rounded-full data-[state=active]:bg-emerald-600 data-[state=active]:text-white border"
              >
                All Services
              </TabsTrigger>
              <TabsTrigger
                value="background-check"
                className="px-5 py-2.5 rounded-full data-[state=active]:bg-emerald-600 data-[state=active]:text-white border flex items-center gap-2"
              >
                <Shield className="h-4 w-4" />
                Background Checks
              </TabsTrigger>
              <TabsTrigger
                value="people-search"
                className="px-5 py-2.5 rounded-full data-[state=active]:bg-emerald-600 data-[state=active]:text-white border flex items-center gap-2"
              >
                <Users className="h-4 w-4" />
                People Search
              </TabsTrigger>
              <TabsTrigger
                value="tenant-screening"
                className="px-5 py-2.5 rounded-full data-[state=active]:bg-emerald-600 data-[state=active]:text-white border flex items-center gap-2"
              >
                <HomeIcon className="h-4 w-4" />
                Tenant Screening
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              {services.map((service, index) => (
                <ServiceCard key={service.id} service={service} rank={index + 1} />
              ))}
            </TabsContent>

            <TabsContent value="background-check" className="space-y-6" id="background-checks">
              {backgroundCheckServices.map((service, index) => (
                <ServiceCard key={service.id} service={service} rank={index + 1} />
              ))}
            </TabsContent>

            <TabsContent value="people-search" className="space-y-6" id="people-search">
              {peopleSearchServices.map((service, index) => (
                <ServiceCard key={service.id} service={service} rank={index + 1} />
              ))}
            </TabsContent>

            <TabsContent value="tenant-screening" className="space-y-6" id="tenant-screening">
              {tenantScreeningServices.map((service, index) => (
                <ServiceCard key={service.id} service={service} rank={index + 1} />
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16" id="comparison">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Side-by-Side Comparison
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Compare features and pricing across our top-rated services
            </p>
          </div>

          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border overflow-hidden">
            <ComparisonTable services={services} />
          </div>

          <div className="mt-6 max-w-5xl mx-auto">
            <AffiliateDisclosure />
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <section className="py-20 bg-gray-50" id="lead-form">
        <div className="container mx-auto px-4 max-w-5xl">
          <LeadForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16" id="faq">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get answers to common questions about background checks and screening services
            </p>
          </div>
          <FAQ />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Find the Right Service?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Compare our top-rated background check services and make an informed
            decision today. Need help? Get a free consultation from our experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-colors"
            >
              Compare Services
            </a>
            <a
              href="#lead-form"
              className="inline-flex items-center justify-center px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-colors"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
