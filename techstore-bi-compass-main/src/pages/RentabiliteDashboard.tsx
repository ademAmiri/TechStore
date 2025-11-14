import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import KPICard from "@/components/dashboard/KPICard";
import GaugeChart from "@/components/dashboard/GaugeChart";
import { rentabiliteData } from "@/data/techstoreData";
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
} from "recharts";
import { AlertTriangle, TrendingUp, Package } from "lucide-react";

const COLORS = ["#e63946", "#f77f00", "#06ffa5", "#118ab2", "#073b4c"];

const RentabiliteDashboard = () => {
  const derniereMarge = rentabiliteData.margeNette[rentabiliteData.margeNette.length - 1];
  const progressionMarge = ((derniereMarge.marge - 3) / (5 - 3)) * 100;

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-rentabilite animate-pulse"></div>
          <h2 className="text-3xl font-bold tracking-tight">Axe Rentabilité</h2>
        </div>
        <p className="text-muted-foreground">
          Objectif stratégique: Améliorer la marge nette de 3 % à 5 % d'ici fin 2027
        </p>
      </div>

      {/* KPIs Principaux */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Marge Nette Actuelle"
          value={derniereMarge.marge}
          unit="%"
          trend="up"
          trendValue="+0.2%"
          variant="rentabilite"
        />
        <KPICard
          title="Objectif 2027"
          value="5.0"
          unit="%"
          subtitle={`${progressionMarge.toFixed(0)}% atteint`}
          variant="rentabilite"
        />
        <KPICard
          title="Taux de Rupture"
          value="3.8"
          unit="%"
          trend="down"
          trendValue="-0.4%"
          variant="rentabilite"
        />
        <KPICard
          title="Coût Ruptures (Déc)"
          value="17K"
          unit="€"
          trend="down"
          trendValue="-10%"
          variant="rentabilite"
        />
      </div>

      {/* Niveau Stratégique */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-rentabilite" />
          <h3 className="text-xl font-semibold">Niveau Stratégique</h3>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Évolution de la marge nette */}
          <Card>
            <CardHeader>
              <CardTitle>Évolution de la Marge Nette</CardTitle>
              <CardDescription>Progression vers l'objectif de 5%</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={rentabiliteData.margeNette}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="mois" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="marge"
                    stroke="hsl(var(--rentabilite))"
                    strokeWidth={3}
                    name="Marge Nette (%)"
                    dot={{ fill: "hsl(var(--rentabilite))", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey={() => 5}
                    stroke="hsl(var(--muted-foreground))"
                    strokeDasharray="5 5"
                    name="Objectif 5%"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Jauge de progression */}
          <Card>
            <CardHeader>
              <CardTitle>Progression vers l'Objectif</CardTitle>
              <CardDescription>Marge nette cible: 5%</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center pt-6">
              <GaugeChart
                value={derniereMarge.marge}
                max={5}
                label="Marge Nette"
                variant="rentabilite"
              />
            </CardContent>
          </Card>
        </div>

        {/* CA et Charges */}
        <Card>
          <CardHeader>
            <CardTitle>Chiffre d'Affaires vs Charges</CardTitle>
            <CardDescription>Évolution trimestrielle 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rentabiliteData.caCharges}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="periode" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                  }}
                />
                <Legend />
                <Bar dataKey="ca" fill="hsl(var(--croissance))" name="CA (€)" />
                <Bar dataKey="charges" fill="hsl(var(--rentabilite))" name="Charges (€)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Structure des charges */}
        <Card>
          <CardHeader>
            <CardTitle>Structure des Charges</CardTitle>
            <CardDescription>Répartition par catégorie</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 lg:grid-cols-2">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={rentabiliteData.structureCharges}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, pourcentage }) => `${name} ${pourcentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="montant"
                  >
                    {rentabiliteData.structureCharges.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-3">
                {rentabiliteData.structureCharges.map((charge, index) => (
                  <div key={charge.categorie} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-sm"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="text-sm font-medium">{charge.categorie}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">
                        {(charge.montant / 1000).toFixed(0)}K €
                      </p>
                      <p className="text-xs text-muted-foreground">{charge.pourcentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Niveau Tactique */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-rentabilite" />
          <h3 className="text-xl font-semibold">Niveau Tactique</h3>
          <span className="text-sm text-muted-foreground">
            Réduire la rupture de stock de 12% à 3%
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Évolution rupture de stock */}
          <Card>
            <CardHeader>
              <CardTitle>Évolution Rupture de Stock</CardTitle>
              <CardDescription>Taux mensuel et coût associé</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={rentabiliteData.ruptureStock}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="mois" stroke="hsl(var(--muted-foreground))" />
                  <YAxis
                    yAxisId="left"
                    stroke="hsl(var(--muted-foreground))"
                    label={{ value: "Taux (%)", angle: -90, position: "insideLeft" }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="hsl(var(--muted-foreground))"
                    label={{ value: "Coût (€)", angle: 90, position: "insideRight" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="taux"
                    stroke="hsl(var(--rentabilite))"
                    strokeWidth={2}
                    name="Taux Rupture (%)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="cout"
                    stroke="hsl(var(--chart-4))"
                    strokeWidth={2}
                    name="Coût (€)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Produits les plus touchés - Pareto */}
          <Card>
            <CardHeader>
              <CardTitle>Analyse Pareto - Produits à Rupture</CardTitle>
              <CardDescription>Occurrences et impact CA</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={rentabiliteData.produitsRupture} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis type="category" dataKey="produit" stroke="hsl(var(--muted-foreground))" width={120} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="occurrences" fill="hsl(var(--rentabilite))" name="Occurrences" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Niveau Opératoire */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-rentabilite" />
          <h3 className="text-xl font-semibold">Niveau Opératoire</h3>
          <span className="text-sm text-muted-foreground">Alertes stock bas</span>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Alertes Stock - Action Immédiate</CardTitle>
            <CardDescription>Produits sous le seuil de sécurité</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rentabiliteData.alertesStock.map((alerte) => (
                <div
                  key={alerte.produit}
                  className={`flex items-center justify-between rounded-lg border-l-4 p-4 ${
                    alerte.statut === "critique"
                      ? "border-destructive bg-destructive/5"
                      : "border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle
                      className={
                        alerte.statut === "critique" ? "text-destructive" : "text-yellow-600"
                      }
                    />
                    <div>
                      <p className="font-semibold">{alerte.produit}</p>
                      <p className="text-sm text-muted-foreground">
                        Seuil: {alerte.seuil} unités
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{alerte.stockActuel}</p>
                    <p className="text-xs uppercase font-medium">
                      {alerte.statut === "critique" ? "CRITIQUE" : "ALERTE"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RentabiliteDashboard;
