import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import KPICard from "@/components/dashboard/KPICard";
import GaugeChart from "@/components/dashboard/GaugeChart";
import { croissanceData } from "@/data/techstoreData";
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
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts";
import { TrendingUp, Target, ShoppingCart } from "lucide-react";

const COLORS = ["#7209b7", "#560bad", "#3a0ca3", "#4361ee"];

const CroissanceDashboard = () => {
  const dernierCA = croissanceData.caTrimestriel[croissanceData.caTrimestriel.length - 1];
  const croissance = ((croissanceData.croissanceActuelle / croissanceData.objectifCroissance) * 100);

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-croissance animate-pulse"></div>
          <h2 className="text-3xl font-bold tracking-tight">Axe Croissance</h2>
        </div>
        <p className="text-muted-foreground">
          Objectif stratégique: +40% de CA en 3 ans (2024-2027)
        </p>
      </div>

      {/* KPIs Principaux */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="CA Actuel"
          value="12.7"
          unit="M€"
          trend="up"
          trendValue="+28%"
          variant="croissance"
        />
        <KPICard
          title="Objectif 2027"
          value="17.8"
          unit="M€"
          subtitle={`${croissance.toFixed(0)}% atteint`}
          variant="croissance"
        />
        <KPICard
          title="CA Dernier Trimestre"
          value={(dernierCA.ca / 1000000).toFixed(1)}
          unit="M€"
          trend="up"
          trendValue="+13%"
          variant="croissance"
        />
        <KPICard
          title="E-commerce"
          value="4.5"
          unit="M€"
          trend="up"
          trendValue="+35%"
          variant="croissance"
        />
      </div>

      {/* Niveau Stratégique */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-croissance" />
          <h3 className="text-xl font-semibold">Niveau Stratégique</h3>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* CA Trimestriel */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Évolution du Chiffre d'Affaires</CardTitle>
              <CardDescription>CA trimestriel vs objectifs</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={croissanceData.caTrimestriel}>
                  <defs>
                    <linearGradient id="colorCA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--croissance))" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="hsl(var(--croissance))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="trimestre" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="ca"
                    stroke="hsl(var(--croissance))"
                    fillOpacity={1}
                    fill="url(#colorCA)"
                    strokeWidth={3}
                    name="CA Réalisé (€)"
                  />
                  <Line
                    type="monotone"
                    dataKey="objectif"
                    stroke="hsl(var(--muted-foreground))"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    name="Objectif (€)"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Jauge progression */}
          <Card>
            <CardHeader>
              <CardTitle>Progression</CardTitle>
              <CardDescription>Vers +40% de croissance</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center pt-6">
              <GaugeChart
                value={croissanceData.croissanceActuelle}
                max={croissanceData.objectifCroissance}
                label="Croissance Actuelle"
                variant="croissance"
              />
            </CardContent>
          </Card>
        </div>

        {/* CA par Canal */}
        <Card>
          <CardHeader>
            <CardTitle>Chiffre d'Affaires par Canal de Distribution</CardTitle>
            <CardDescription>Performance et évolution par canal</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={croissanceData.caParCanal} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="category" dataKey="canal" stroke="hsl(var(--muted-foreground))" />
                <YAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                  }}
                />
                <Legend />
                <Bar dataKey="ca" fill="hsl(var(--croissance))" name="CA (€)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {croissanceData.caParCanal.map((canal) => (
                <div
                  key={canal.canal}
                  className="rounded-lg border bg-croissance-light/20 p-3"
                >
                  <p className="text-sm font-medium text-muted-foreground">{canal.canal}</p>
                  <p className="text-2xl font-bold">{(canal.ca / 1000000).toFixed(1)}M€</p>
                  <p className="text-sm text-green-600 font-medium">↗ +{canal.evolution}%</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CA par Catégorie */}
        <Card>
          <CardHeader>
            <CardTitle>Répartition par Catégorie de Produits</CardTitle>
            <CardDescription>Part de marché par segment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 lg:grid-cols-2">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={croissanceData.caParCategorie}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ categorie, part }) => `${categorie} ${part}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="valeur"
                  >
                    {croissanceData.caParCategorie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {croissanceData.caParCategorie.map((categorie, index) => (
                  <div
                    key={categorie.categorie}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-4 w-4 rounded"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="font-medium">{categorie.categorie}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{(categorie.valeur / 1000000).toFixed(1)}M€</p>
                      <p className="text-sm text-muted-foreground">{categorie.part}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights & Actions */}
      <Card className="border-croissance/30 bg-croissance-light/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-croissance" />
            Insights & Recommandations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border bg-card p-4">
              <ShoppingCart className="mb-2 h-8 w-8 text-croissance" />
              <h4 className="font-semibold mb-1">E-commerce en forte hausse</h4>
              <p className="text-sm text-muted-foreground">
                Le canal e-commerce affiche +35% de croissance. Investir davantage dans le digital.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <Target className="mb-2 h-8 w-8 text-croissance" />
              <h4 className="font-semibold mb-1">Objectif à portée</h4>
              <p className="text-sm text-muted-foreground">
                70% de l'objectif atteint. Maintenir le rythme pour atteindre +40% en 2027.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <TrendingUp className="mb-2 h-8 w-8 text-croissance" />
              <h4 className="font-semibold mb-1">Diversification réussie</h4>
              <p className="text-sm text-muted-foreground">
                Les marketplaces et le B2B montrent un fort potentiel (+45% et +28%).
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CroissanceDashboard;
