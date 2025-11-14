import { cn } from "@/lib/utils";

interface GaugeChartProps {
  value: number;
  max: number;
  label: string;
  variant?: "rentabilite" | "croissance" | "satisfaction" | "digital";
}

const GaugeChart = ({ value, max, label, variant = "rentabilite" }: GaugeChartProps) => {
  const percentage = (value / max) * 100;
  const rotation = (percentage / 100) * 180 - 90;

  const colorClasses = {
    rentabilite: "text-rentabilite",
    croissance: "text-croissance",
    satisfaction: "text-satisfaction",
    digital: "text-digital",
  };

  const bgClasses = {
    rentabilite: "from-rentabilite to-rentabilite-dark",
    croissance: "from-croissance to-croissance-dark",
    satisfaction: "from-satisfaction to-satisfaction-dark",
    digital: "from-digital to-digital-dark",
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative w-48 h-24 overflow-hidden">
        <div className="absolute inset-0 rounded-t-full border-8 border-muted"></div>
        <div
          className={cn(
            "absolute inset-0 rounded-t-full border-8 border-transparent bg-gradient-to-r transition-all duration-700",
            bgClasses[variant]
          )}
          style={{
            clipPath: `polygon(0 100%, 50% 100%, 50% 0, ${
              percentage > 50 ? 100 : 50 + percentage
            }% 0, ${percentage > 50 ? 100 : 50 + percentage}% 100%)`,
            transform: `rotate(${Math.min(rotation, 90)}deg)`,
            transformOrigin: "bottom center",
          }}
        ></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-foreground shadow-lg"></div>
      </div>
      <div className="text-center space-y-1">
        <p className={cn("text-4xl font-bold", colorClasses[variant])}>
          {value.toFixed(1)}{" "}
          <span className="text-lg text-muted-foreground">/ {max}</span>
        </p>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-xs font-medium">{percentage.toFixed(1)}% de l'objectif</p>
      </div>
    </div>
  );
};

export default GaugeChart;
