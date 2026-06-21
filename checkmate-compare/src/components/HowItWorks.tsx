import { Search, BarChart3, CheckCircle2, ArrowRight } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "1. Tell Us Your Needs",
      description:
        "Select the type of check you need - background check, people search, or tenant screening. Filter by features, price, and compliance requirements.",
    },
    {
      icon: BarChart3,
      title: "2. Compare Options",
      description:
        "Review our side-by-side comparisons with honest pros and cons, pricing details, and user ratings to find the best service for your situation.",
    },
    {
      icon: CheckCircle2,
      title: "3. Get Started",
      description:
        "Click through to your chosen service with our affiliate link, or request a free consultation with a screening specialist for personalized guidance.",
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {steps.map((step, index) => (
        <div key={step.title} className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="h-16 w-16 rounded-2xl bg-emerald-100 flex items-center justify-center mb-4">
              <step.icon className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
            <p className="text-gray-600">{step.description}</p>
          </div>
          {index < steps.length - 1 && (
            <div className="hidden md:block absolute top-8 left-[60%] w-[80%]">
              <ArrowRight className="h-6 w-6 text-gray-300" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
