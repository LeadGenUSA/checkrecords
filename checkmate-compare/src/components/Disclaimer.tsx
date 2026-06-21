import { AlertTriangle, Info } from "lucide-react";

export function Disclaimer() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
      <div className="flex items-start gap-4">
        <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="h-5 w-5 text-amber-600" />
        </div>
        <div>
          <h3 className="font-semibold text-amber-800 mb-2">
            Important FCRA Compliance Notice
          </h3>
          <div className="text-sm text-amber-700 space-y-2">
            <p>
              <strong>For Employment, Housing, or Credit Decisions:</strong> If you
              intend to use background check information for employment screening,
              tenant screening, or credit-related decisions, you must use an
              FCRA-compliant Consumer Reporting Agency (CRA). Services like
              TruthFinder, BeenVerified, Spokeo, and similar consumer-facing
              platforms are NOT FCRA-compliant and cannot be used for these
              purposes.
            </p>
            <p>
              <strong>Personal Use Only:</strong> Many services reviewed on this
              site are designed for personal use, such as reconnecting with family,
              researching potential dates, or general curiosity. Using these
              services for prohibited purposes may violate federal and state laws.
            </p>
            <p>
              <strong>Our Recommendations:</strong> For FCRA-compliant employment
              or tenant screening, we recommend services like TransUnion SmartMove,
              Checkr, GoodHire, or RentPrep, which are specifically designed for
              these purposes and comply with the Fair Credit Reporting Act.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AffiliateDisclosure() {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-600">
      <div className="flex items-start gap-3">
        <Info className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
        <p>
          <strong>Affiliate Disclosure:</strong> This website contains affiliate
          links. We may receive compensation when you click on links to products
          and services reviewed on this site. This does not influence our reviews,
          which are based on research, user feedback, and our editorial team&apos;s
          assessment. Our goal is to provide honest, unbiased information to help
          you make informed decisions.
        </p>
      </div>
    </div>
  );
}
