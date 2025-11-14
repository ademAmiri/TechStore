import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  DollarSign,
  Users,
  Smartphone,
  LayoutDashboard,
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  {
    name: "Vue d'ensemble",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Rentabilité",
    href: "/rentabilite",
    icon: DollarSign,
    color: "rentabilite",
  },
  {
    name: "Croissance",
    href: "/croissance",
    icon: TrendingUp,
    color: "croissance",
  },
  {
    name: "Satisfaction",
    href: "/satisfaction",
    icon: Users,
    color: "satisfaction",
  },
  {
    name: "Transformation Digitale",
    href: "/digital",
    icon: Smartphone,
    color: "digital",
  },
];

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <LayoutDashboard className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">TechStore</h1>
                <p className="text-xs text-muted-foreground">
                  Dashboard BI - Méthodologie GIMSI
                </p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Dernière mise à jour: Décembre 2024
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors hover:text-foreground",
                    isActive
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">{children}</main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-6 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 TechStore - Dashboard BI GIMSI</p>
        </div>
      </footer>
    </div>
  );
};

export default DashboardLayout;
