"use client";

import Link from "next/link";
import { Star, Check, ExternalLink, Shield, Clock, Award, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Service } from "@/lib/data";

interface ServiceCardProps {
  service: Service;
  rank: number;
}

export function ServiceCard({ service, rank }: ServiceCardProps) {
  const getBadgeColor = (badge: string) => {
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
  };

  const getBadgeLabel = (badge: string) => {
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
  };

  return (
    <Card className="relative overflow-hidden border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300">
      {/* Rank Badge */}
      <div className="absolute top-0 left-0 bg-gray-900 text-white px-4 py-2 rounded-br-xl font-bold text-lg">
        #{rank}
      </div>

      {/* Badge */}
      {service.badge && (
        <div className="absolute top-4 right-4">
          <Badge className={`${getBadgeColor(service.badge)} border font-medium`}>
            <Award className="h-3 w-3 mr-1" />
            {getBadgeLabel(service.badge)}
          </Badge>
        </div>
      )}

      <div className="p-6 pt-14">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Logo & Basic Info */}
          <div className="flex items-start gap-4 lg:w-1/4">
            <div className="h-16 w-16 rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src={service.logo}
                alt={service.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <Link href={`/services/${service.id}`} className="text-xl font-bold text-gray-900 hover:text-emerald-600 transition-colors">
                {service.name}
              </Link>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(service.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {service.rating}
                </span>
                <span className="text-sm text-gray-500">
                  ({service.reviewCount.toLocaleString()} reviews on {service.ratingSource === "trustpilot" ? "Trustpilot" : service.ratingSource === "g2" ? "G2" : service.ratingSource === "capterra" ? "Capterra" : service.ratingSource === "bbb" ? "BBB" : "Editorial"})
                </span>
              </div>
              {service.fcraCompliant && (
                <div className="flex items-center gap-1 mt-2">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <span className="text-xs font-medium text-emerald-600">
                    FCRA Compliant
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="lg:w-1/3">
            <p className="text-sm text-gray-600 mb-3">{service.description}</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
              {service.features.slice(0, 6).map((feature) => (
                <div key={feature} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="lg:w-1/5">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-1">Data Accuracy</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${service.dataAccuracy}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    {service.dataAccuracy}%
                  </span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-1">Turnaround</div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">
                    {service.turnaroundTime}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="lg:w-1/5 flex flex-col items-center lg:items-end gap-3">
            <div className="text-center lg:text-right">
              <div className="text-xs text-gray-500 mb-1">Starting from</div>
              <div className="text-2xl font-bold text-gray-900">
                ${service.pricing.startingPrice}
              </div>
              <div className="text-xs text-gray-500">
                {service.pricing.type === "subscription" ? "/month" : "/report"}
              </div>
            </div>
            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-700 text-white w-full lg:w-auto"
            >
              <a
                href={service.affiliateUrl}
                target="_blank"
                rel="noopener sponsored"
                className="flex items-center justify-center gap-2"
              >
                Visit Site
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <span className="text-xs text-gray-400">Affiliate Link</span>
            <Link
              href={`/services/${service.id}`}
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1"
            >
              Read Full Review
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Pros & Cons */}
        <div className="mt-6 pt-6 border-t grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Pros</h4>
            <ul className="space-y-1">
              {service.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2 text-sm text-gray-600">
                  <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Cons</h4>
            <ul className="space-y-1">
              {service.cons.map((con) => (
                <li key={con} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="h-4 w-4 flex items-center justify-center text-red-500 flex-shrink-0">
                    -
                  </span>
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Card>
  );
}
