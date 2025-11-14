import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import KPICard from "@/components/dashboard/KPICard";
import GaugeChart from "@/components/dashboard/GaugeChart";
import { digitalData } from "@/data/techstoreData";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
  Treemap,
} from "recharts";
import { Smartphone, TrendingUp, ShoppingBag, Activity } from "lucide-react";

const DigitalDashboard = () => {
  const dernierMois = digitalData.caEcommerce[digitalData.caEcommerce.length - 1];

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-digital animate-pulse"></div>
          <h2 className="text-3xl font-bold tracking-tight">Axe Transformation Digitale</h2>
        </div>
        <p className="text-muted-foreground">
          Objectif: Atteindre 60% du CA via les canaux digitaux
        </p>
      </div>

      {/* KPIs Principaux */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Part Digital du CA"
          value={dernierMois.pourcentage}
          unit="%"
          trend="up"
          trendValue="+2%"
          variant="digital"
        />
        <KPICard
          title="CA E-commerce (Déc)"
          value="680K"
          unit="€"
          trend="up"
          trendValue="+9%"
          variant="digital"
        />
        <KPICard
          title="Taux de Conversion"
          value="3.8"
          unit="%"
          subtitle="Objectif: 4.5%"
          variant="digital"
        />
        <KPICard
          title="Visiteurs Uniques"
          value="125K"
          trend="up"
          trendValue="+15%"
          variant="digital"
        />
      </div>

      {/* Niveau Stratégique */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-digital" />
          <h3 className="text-xl font-semibold">Niveau Stratégique</h3>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* CA E-commerce */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Évolution du CA E-commerce</CardTitle>
              <CardDescription>CA mensuel et part du total</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={digitalData.caEcommerce}>
                  <defs>
                    <linearGradient id="colorDigital" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--digital))" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="hsl(var(--digital))" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="mois" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis
                    yAxisId="left"
                    stroke="hsl(var(--muted-foreground))"
                    label={{ value: "CA (€)", angle: -90, position: "insideLeft" }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="hsl(var(--muted-foreground))"
                    label={{ value: "% Total", angle: 90, position: "insideRight" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="ca"
                    fill="url(#colorDigital)"
                    stroke="hsl(var(--digital))"
                    strokeWidth={2}
                    name="CA (€)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="pourcentage"
                    stroke="hsl(var(--digital-dark))"
                    strokeWidth={3}
                    name="% du CA Total"
                    dot={{ fill: "hsl(var(--digital-dark))", r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Jauge progression digital */}
          <Card>
            <CardHeader>
              <CardTitle>Progression Digital</CardTitle>
              <CardDescription>Vers 60% du CA</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center pt-6">
              <GaugeChart
                value={digitalData.pourcentageDigital}
                max={digitalData.objectifDigital}
                label="Part Digitale"
                variant="digital"
              />
            </CardContent>
          </Card>
        </div>

        {/* Métriques de conversion */}
        <Card>
          <CardHeader>
            <CardTitle>Métriques de Conversion Digitale</CardTitle>
            <CardDescription>Performance vs objectifs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 lg:grid-cols-2">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={digitalData.conversionDigitale}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="metrique" stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={80} fontSize={11} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="valeur" fill="hsl(var(--digital))" name="Valeur Actuelle" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="objectif" fill="hsl(var(--muted))" name="Objectif" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>

              <div className="space-y-3">
                {digitalData.conversionDigitale.map((metrique) => {
                  const progression = (metrique.valeur / metrique.objectif) * 100;
                  const isGood = progression >= 85;
                  
                  return (
                    <div key={metrique.metrique} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{metrique.metrique}</span>
                        <span className="text-sm text-muted-foreground">
                          {metrique.valeur} / {metrique.objectif}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full transition-all ${
                            isGood ? "bg-digital" : "bg-yellow-500"
                          }`}
                          style={{ width: `${Math.min(progression, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Adoption des services */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-digital" />
            Adoption des Services en Ligne
          </CardTitle>
          <CardDescription>Taux d'adoption et nombre d'utilisations mensuelles</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={digitalData.adoptionServices} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="category" dataKey="service" stroke="hsl(var(--muted-foreground))" />
              <YAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                }}
              />
              <Legend />
              <Bar dataKey="adoption" fill="hsl(var(--digital))" name="Taux d'adoption (%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          
          <div className="mt-6 grid gap-3 md:grid-cols-3 lg:grid-cols-5">
            {digitalData.adoptionServices.map((service) => (
              <div
                key={service.service}
                className="rounded-lg border bg-digital-light/20 p-3 text-center"
              >
                <p className="text-xs font-medium text-muted-foreground mb-1">{service.service}</p>
                <p className="text-2xl font-bold text-digital">{service.adoption}%</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {service.utilisation.toLocaleString()} util./mois
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trafic site - Heatmap simplifiée */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-digital" />
            Sources de Trafic du Site Web
          </CardTitle>
          <CardDescription>Visiteurs et conversions par source</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 lg:grid-cols-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={digitalData.traficSite} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis type="category" dataKey="source" stroke="hsl(var(--muted-foreground))" width={120} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                  }}
                />
                <Legend />
                <Bar dataKey="visiteurs" fill="hsl(var(--digital))" name="Visiteurs" radius={[0, 8, 8, 0]} />
                <Bar dataKey="conversions" fill="hsl(var(--digital-dark))" name="Conversions" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>

            <div className="space-y-3">
              {digitalData.traficSite.map((source) => {
                const tauxConversion = ((source.conversions / source.visiteurs) * 100).toFixed(2);
                
                return (
                  <div
                    key={source.source}
                    className="flex items-center justify-between rounded-lg border p-4 hover:bg-accent transition-colors"
                  >
                    <div>
                      <p className="font-semibold">{source.source}</p>
                      <p className="text-sm text-muted-foreground">
                        {source.visiteurs.toLocaleString()} visiteurs
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-digital">{tauxConversion}%</p>
                      <p className="text-xs text-muted-foreground">Taux conversion</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card className="border-digital/30 bg-digital-light/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-digital" />
            Insights & Opportunités
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border bg-card p-4">
              <Smartphone className="mb-2 h-8 w-8 text-digital" />
              <h4 className="font-semibold mb-1">75% de l'objectif atteint</h4>
              <p className="text-sm text-muted-foreground">
                La transformation digitale avance bien. 45% du CA est déjà digital, objectif 60%.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <Activity className="mb-2 h-8 w-8 text-digital" />
              <h4 className="font-semibold mb-1">Conversion à améliorer</h4>
              <p className="text-sm text-muted-foreground">
                Le taux de conversion (3.8%) reste en-deçà de l'objectif (4.5%). Focus sur l'UX.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <ShoppingBag className="mb-2 h-8 w-8 text-digital" />
              <h4 className="font-semibold mb-1">Services bien adoptés</h4>
              <p className="text-sm text-muted-foreground">
                Le programme fidélité (52%) et l'app mobile (42%) ont un excellent taux d'adoption.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DigitalDashboard;
