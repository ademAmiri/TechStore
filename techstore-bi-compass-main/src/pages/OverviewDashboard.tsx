import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { DollarSign, TrendingUp, Users, Smartphone, ArrowRight, Target } from "lucide-react";
import { rentabiliteData, croissanceData, satisfactionData, digitalData } from "@/data/techstoreData";

const OverviewDashboard = () => {
  const axes = [
    {
      title: "Rentabilité",
      icon: DollarSign,
      color: "rentabilite",
      href: "/rentabilite",
      kpi: {
        label: "Marge Nette",
        value: `${rentabiliteData.margeActuelle}%`,
        target: "5%",
        progress: ((rentabiliteData.margeActuelle - 3) / (5 - 3)) * 100,
      },
      description: "Améliorer la marge nette de 3% à 5% d'ici fin 2027",
    },
    {
      title: "Croissance",
      icon: TrendingUp,
      color: "croissance",
      href: "/croissance",
      kpi: {
        label: "Croissance CA",
        value: `+${croissanceData.croissanceActuelle}%`,
        target: "+40%",
        progress: (croissanceData.croissanceActuelle / croissanceData.objectifCroissance) * 100,
      },
      description: "+40% de CA en 3 ans (2024-2027)",
    },
    {
      title: "Satisfaction Client",
      icon: Users,
      color: "satisfaction",
      href: "/satisfaction",
      kpi: {
        label: "Net Promoter Score",
        value: satisfactionData.npsActuel.toString(),
        target: "≥70",
        progress: (satisfactionData.npsActuel / 100) * 100,
      },
      description: "Maintenir un NPS ≥ 70 et un temps de réponse SAV < 3h",
    },
    {
      title: "Transformation Digitale",
      icon: Smartphone,
      color: "digital",
      href: "/digital",
      kpi: {
        label: "Part Digital",
        value: `${digitalData.pourcentageDigital}%`,
        target: "60%",
        progress: (digitalData.pourcentageDigital / digitalData.objectifDigital) * 100,
      },
      description: "Atteindre 60% du CA via les canaux digitaux",
    },
  ];

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Vue d'Ensemble - TechStore</h2>
        <p className="text-muted-foreground">
          Tableau de bord stratégique basé sur la méthodologie GIMSI
        </p>
      </div>

      {/* Carte de présentation GIMSI */}
      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            Méthodologie GIMSI
          </CardTitle>
          <CardDescription>
            Gestion Intégrée des Métriques et Systèmes d'Information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="font-semibold mb-2">Approche par Axes Stratégiques</h4>
              <p className="text-sm text-muted-foreground">
                La méthodologie GIMSI organise les indicateurs de performance en 4 axes stratégiques majeurs,
                chacun décliné en 3 niveaux : stratégique, tactique et opératoire.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Objectifs 2024-2027</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Marge nette: 3% → 5%</li>
                <li>• Croissance CA: +40%</li>
                <li>• NPS maintenu ≥ 70</li>
                <li>• Part digitale: 45% → 60%</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grille des 4 axes */}
      <div className="grid gap-6 md:grid-cols-2">
        {axes.map((axe) => {
          const Icon = axe.icon;
          const colorClasses = {
            rentabilite: {
              bg: "bg-rentabilite-light/30",
              border: "border-rentabilite/40",
              text: "text-rentabilite",
              progress: "bg-rentabilite",
            },
            croissance: {
              bg: "bg-croissance-light/30",
              border: "border-croissance/40",
              text: "text-croissance",
              progress: "bg-croissance",
            },
            satisfaction: {
              bg: "bg-satisfaction-light/30",
              border: "border-satisfaction/40",
              text: "text-satisfaction",
              progress: "bg-satisfaction",
            },
            digital: {
              bg: "bg-digital-light/30",
              border: "border-digital/40",
              text: "text-digital",
              progress: "bg-digital",
            },
          };

          const colors = colorClasses[axe.color as keyof typeof colorClasses];

          return (
            <Card
              key={axe.title}
              className={`border-2 transition-all hover:shadow-xl ${colors.bg} ${colors.border}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`rounded-lg p-3 ${colors.bg}`}>
                      <Icon className={`h-6 w-6 ${colors.text}`} />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{axe.title}</CardTitle>
                      <CardDescription className="mt-1">{axe.description}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* KPI principal */}
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-medium text-muted-foreground">
                      {axe.kpi.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Objectif: {axe.kpi.target}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-4xl font-bold ${colors.text}`}>
                      {axe.kpi.value}
                    </span>
                  </div>
                  
                  {/* Barre de progression */}
                  <div className="space-y-1">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full transition-all duration-500 ${colors.progress}`}
                        style={{ width: `${Math.min(axe.kpi.progress, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-right text-muted-foreground">
                      {axe.kpi.progress.toFixed(0)}% de l'objectif
                    </p>
                  </div>
                </div>

                {/* Bouton d'accès */}
                <Link to={axe.href}>
                  <Button variant="outline" className="w-full group">
                    Voir le dashboard complet
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Résumé des performances */}
      <Card>
        <CardHeader>
          <CardTitle>Synthèse des Performances</CardTitle>
          <CardDescription>Indicateurs clés consolidés - Décembre 2024</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1 rounded-lg border p-4">
              <p className="text-sm font-medium text-muted-foreground">CA Annuel</p>
              <p className="text-2xl font-bold">12.7 M€</p>
              <p className="text-xs text-green-600">↗ +28% vs 2023</p>
            </div>
            <div className="space-y-1 rounded-lg border p-4">
              <p className="text-sm font-medium text-muted-foreground">Taux de Rupture</p>
              <p className="text-2xl font-bold">3.8%</p>
              <p className="text-xs text-green-600">↘ -8.2 pts vs Jan</p>
            </div>
            <div className="space-y-1 rounded-lg border p-4">
              <p className="text-sm font-medium text-muted-foreground">Promoteurs</p>
              <p className="text-2xl font-bold">79%</p>
              <p className="text-xs text-green-600">↗ +21 pts vs Jan</p>
            </div>
            <div className="space-y-1 rounded-lg border p-4">
              <p className="text-sm font-medium text-muted-foreground">Visiteurs Web</p>
              <p className="text-2xl font-bold">125K</p>
              <p className="text-xs text-green-600">↗ +15% vs Nov</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OverviewDashboard;
