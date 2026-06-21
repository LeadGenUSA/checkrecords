import { Shield, Search, Home, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import Link from "next/link";

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  serviceCount: number;
}

export function CategoryCard({ id, name, description, icon, serviceCount }: CategoryCardProps) {
  const IconComponent = icon === "Shield" ? Shield : icon === "Search" ? Search : Home;

  return (
    <Link href={`/#${id}`}>
      <Card className="p-6 hover:shadow-lg hover:border-emerald-300 transition-all duration-300 cursor-pointer group h-full">
        <div className="flex items-start gap-4">
          <div className="h-14 w-14 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600 transition-colors">
            <IconComponent className="h-7 w-7 text-emerald-600 group-hover:text-white transition-colors" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
              {name}
              <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="text-sm text-gray-600 mb-2">{description}</p>
            <span className="text-xs font-medium text-emerald-600">
              {serviceCount} services compared
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
