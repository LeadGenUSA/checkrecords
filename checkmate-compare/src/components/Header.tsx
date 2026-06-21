"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/checkrecords-logo.jpg"
              alt="CheckRecords logo"
              width={36}
              height={36}
              priority
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="text-xl font-bold text-gray-900">CheckRecords</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#services"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Compare Services
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                Categories
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-lg shadow-lg border p-2 min-w-[200px]">
                  <Link
                    href="/#background-checks"
                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md"
                  >
                    Background Checks
                  </Link>
                  <Link
                    href="/#people-search"
                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md"
                  >
                    People Search
                  </Link>
                  <Link
                    href="/#tenant-screening"
                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md"
                  >
                    Tenant Screening
                  </Link>
                </div>
              </div>
            </div>
            <Link
              href="/#how-it-works"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/#faq"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              FAQ
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              asChild
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Link href="/#lead-form">Get Free Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <Link
                href="/#services"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                Compare Services
              </Link>
              <Link
                href="/#background-checks"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                Background Checks
              </Link>
              <Link
                href="/#people-search"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                People Search
              </Link>
              <Link
                href="/#tenant-screening"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                Tenant Screening
              </Link>
              <Link
                href="/#faq"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ
              </Link>
              <Button
                asChild
                className="bg-emerald-600 hover:bg-emerald-700 text-white w-full mt-2"
              >
                <Link href="/#lead-form">Get Free Consultation</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
