import { ArrowUp, ArrowDown, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "rentabilite" | "croissance" | "satisfaction" | "digital";
  subtitle?: string;
}

const KPICard = ({
  title,
  value,
  unit,
  trend,
  trendValue,
  variant = "rentabilite",
  subtitle,
}: KPICardProps) => {
  const variantStyles = {
    rentabilite: "border-rentabilite/20 bg-rentabilite-light/30",
    croissance: "border-croissance/20 bg-croissance-light/30",
    satisfaction: "border-satisfaction/20 bg-satisfaction-light/30",
    digital: "border-digital/20 bg-digital-light/30",
  };

  const iconStyles = {
    rentabilite: "text-rentabilite",
    croissance: "text-croissance",
    satisfaction: "text-satisfaction",
    digital: "text-digital",
  };

  return (
    <Card className={cn("border-2 transition-all hover:shadow-lg", variantStyles[variant])}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold tracking-tight">
                {value}
                {unit && <span className="text-xl ml-1">{unit}</span>}
              </h3>
            </div>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {trend && (
            <div
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
                trend === "up" && "bg-green-100 text-green-700",
                trend === "down" && "bg-red-100 text-red-700",
                trend === "neutral" && "bg-gray-100 text-gray-700"
              )}
            >
              {trend === "up" && <ArrowUp className="h-3 w-3" />}
              {trend === "down" && <ArrowDown className="h-3 w-3" />}
              {trend === "neutral" && <TrendingUp className="h-3 w-3" />}
              {trendValue}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default KPICard;
