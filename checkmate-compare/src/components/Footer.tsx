import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/checkrecords-logo.jpg"
                alt="CheckRecords logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="text-xl font-bold text-white">CheckRecords</span>
            </Link>
            <p className="text-sm mb-4">
              Your trusted resource for comparing background check, people search,
              and tenant screening services. Make informed decisions with our
              unbiased reviews.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4" />
              <a href="mailto:info@checkrecords.com" className="hover:text-white">
                info@checkrecords.com
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#background-checks" className="hover:text-white transition-colors">
                  Background Checks
                </Link>
              </li>
              <li>
                <Link href="/#people-search" className="hover:text-white transition-colors">
                  People Search
                </Link>
              </li>
              <li>
                <Link href="/#tenant-screening" className="hover:text-white transition-colors">
                  Tenant Screening
                </Link>
              </li>
              <li>
                <Link href="/#comparison" className="hover:text-white transition-colors">
                  Compare Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/#lead-form" className="hover:text-white transition-colors">
                  Get Consultation
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FCRA Guidelines
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Affiliate Disclosure
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FCRA Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-center md:text-left">
              &copy; {currentYear} CheckRecords. All rights reserved.
            </p>
            <p className="text-xs text-center md:text-right max-w-xl">
              The information on this site is for general informational purposes only
              and does not constitute legal advice. Some services reviewed may not be
              FCRA-compliant and should not be used for employment, housing, or credit
              decisions.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
