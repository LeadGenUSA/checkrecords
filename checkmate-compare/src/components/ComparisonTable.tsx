"use client";

import { Check, X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Service } from "@/lib/data";

interface ComparisonTableProps {
  services: Service[];
}

export function ComparisonTable({ services }: ComparisonTableProps) {
  const allFeatures = [
    "Criminal Records",
    "Contact Information",
    "Social Media Profiles",
    "Address History",
    "Employment Verification",
    "Education Verification",
    "Credit Reports",
    "Eviction History",
    "Court Records",
    "Dark Web Monitoring",
    "FCRA Compliant",
  ];

  const hasFeature = (service: Service, feature: string) => {
    if (feature === "FCRA Compliant") return service.fcraCompliant;
    return service.features.some(
      (f) => f.toLowerCase().includes(feature.toLowerCase())
    );
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="w-[200px] font-semibold text-gray-900">
              Features
            </TableHead>
            {services.slice(0, 4).map((service) => (
              <TableHead key={service.id} className="text-center min-w-[150px]">
                <div className="flex flex-col items-center gap-2">
                  <div className="h-10 w-10 rounded-lg bg-gray-100 overflow-hidden">
                    <img
                      src={service.logo}
                      alt={service.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-semibold text-gray-900">{service.name}</span>
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* Pricing Row */}
          <TableRow className="bg-emerald-50/50">
            <TableCell className="font-medium text-gray-900">Starting Price</TableCell>
            {services.slice(0, 4).map((service) => (
              <TableCell key={service.id} className="text-center">
                <span className="font-bold text-emerald-700">
                  ${service.pricing.startingPrice}
                </span>
                <span className="text-xs text-gray-500 block">
                  {service.pricing.type === "subscription" ? "/mo" : "/report"}
                </span>
              </TableCell>
            ))}
          </TableRow>

          {/* Rating Row */}
          <TableRow>
            <TableCell className="font-medium text-gray-900">Rating</TableCell>
            {services.slice(0, 4).map((service) => (
              <TableCell key={service.id} className="text-center">
                <span className="font-semibold text-gray-900">{service.rating}</span>
                <span className="text-xs text-gray-500"> / 5</span>
              </TableCell>
            ))}
          </TableRow>

          {/* Feature Rows */}
          {allFeatures.map((feature, index) => (
            <TableRow key={feature} className={index % 2 === 0 ? "bg-gray-50/50" : ""}>
              <TableCell className="font-medium text-gray-700">{feature}</TableCell>
              {services.slice(0, 4).map((service) => (
                <TableCell key={service.id} className="text-center">
                  {hasFeature(service, feature) ? (
                    <Check className="h-5 w-5 text-emerald-600 mx-auto" />
                  ) : (
                    <X className="h-5 w-5 text-gray-300 mx-auto" />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}

          {/* CTA Row */}
          <TableRow className="bg-gray-50">
            <TableCell />
            {services.slice(0, 4).map((service) => (
              <TableCell key={service.id} className="text-center py-4">
                <Button
                  asChild
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <a
                    href={service.affiliateUrl}
                    target="_blank"
                    rel="noopener sponsored"
                    className="flex items-center gap-1"
                  >
                    Visit Site
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </TableCell>
            ))}
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
