import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import KPICard from "@/components/dashboard/KPICard";
import { satisfactionData } from "@/data/techstoreData";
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Heart, MessageCircle, Clock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const COLORS_SENTIMENT = ["#10b981", "#94a3b8", "#ef4444"];

const SatisfactionDashboard = () => {
  const dernierNPS = satisfactionData.npsEvolution[satisfactionData.npsEvolution.length - 1];

  const getNPSColor = (nps: number) => {
    if (nps >= 70) return "text-green-600";
    if (nps >= 50) return "text-satisfaction";
    if (nps >= 30) return "text-yellow-600";
    return "text-orange-600";
  };

  const getNPSLabel = (nps: number) => {
    if (nps >= 70) return "Excellent";
    if (nps >= 50) return "Très Bon";
    if (nps >= 30) return "Bon";
    return "Amélioration nécessaire";
  };

  const sentimentData = [
    { name: "Positifs", value: satisfactionData.commentairesPositifs, color: COLORS_SENTIMENT[0] },
    { name: "Neutres", value: satisfactionData.commentairesNeutres, color: COLORS_SENTIMENT[1] },
    { name: "Négatifs", value: satisfactionData.commentairesNegatifs, color: COLORS_SENTIMENT[2] },
  ];

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-satisfaction animate-pulse"></div>
          <h2 className="text-3xl font-bold tracking-tight">Axe Satisfaction Client</h2>
        </div>
        <p className="text-muted-foreground">
          Objectif: Maintenir un NPS ≥ 70 et un temps de réponse SAV &lt; 3h
        </p>
      </div>

      {/* KPIs Principaux */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Net Promoter Score"
          value={dernierNPS.nps}
          trend="up"
          trendValue="+5 pts"
          variant="satisfaction"
          subtitle={getNPSLabel(dernierNPS.nps)}
        />
        <KPICard
          title="Promoteurs"
          value={dernierNPS.promoteurs}
          unit="%"
          trend="up"
          trendValue="+2%"
          variant="satisfaction"
        />
        <KPICard
          title="Détracteurs"
          value={dernierNPS.detracteurs}
          unit="%"
          trend="down"
          trendValue="-3%"
          variant="satisfaction"
        />
        <KPICard
          title="Temps Réponse Moyen"
          value="2.8"
          unit="h"
          trend="down"
          trendValue="-0.5h"
          variant="satisfaction"
        />
      </div>

      {/* Score NPS - Thermomètre */}
      <Card className="border-satisfaction/30 bg-satisfaction-light/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-satisfaction" />
            Score NPS - Thermomètre
          </CardTitle>
          <CardDescription>Net Promoter Score actuel et évolution</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Thermomètre NPS */}
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="relative h-64 w-24">
                {/* Fond du thermomètre */}
                <div className="absolute inset-x-0 bottom-0 h-full rounded-full bg-gradient-to-t from-red-200 via-yellow-200 to-green-200 border-4 border-foreground/20"></div>
                
                {/* Niveau actuel */}
                <div
                  className="absolute inset-x-0 bottom-0 rounded-full bg-gradient-to-t from-satisfaction to-green-500"
                  style={{ height: `${(dernierNPS.nps / 100) * 100}%` }}
                ></div>
                
                {/* Bulbe */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 h-16 w-16 rounded-full bg-satisfaction border-4 border-foreground/20"></div>
              </div>
              
              <div className="text-center space-y-1">
                <p className={cn("text-5xl font-bold", getNPSColor(dernierNPS.nps))}>
                  {dernierNPS.nps}
                </p>
                <p className="text-sm font-medium text-muted-foreground">
                  {getNPSLabel(dernierNPS.nps)}
                </p>
                <div className="flex gap-4 text-xs mt-4">
                  <div>
                    <p className="text-green-600 font-semibold">Promoteurs</p>
                    <p className="text-2xl font-bold">{dernierNPS.promoteurs}%</p>
                  </div>
                  <div>
                    <p className="text-red-600 font-semibold">Détracteurs</p>
                    <p className="text-2xl font-bold">{dernierNPS.detracteurs}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Évolution NPS */}
            <div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={satisfactionData.npsEvolution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="mois" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="nps"
                    stroke="hsl(var(--satisfaction))"
                    strokeWidth={3}
                    name="NPS"
                    dot={{ fill: "hsl(var(--satisfaction))", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey={() => 70}
                    stroke="hsl(var(--muted-foreground))"
                    strokeDasharray="5 5"
                    name="Objectif 70"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Temps de réponse SAV */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-satisfaction" />
            Temps de Réponse SAV par Canal
          </CardTitle>
          <CardDescription>Performance vs objectifs</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={satisfactionData.tempsReponse}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="canal" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: "Heures", angle: -90 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                }}
              />
              <Legend />
              <Bar dataKey="temps" fill="hsl(var(--satisfaction))" name="Temps Réel (h)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="objectif" fill="hsl(var(--muted))" name="Objectif (h)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Satisfaction par aspect - Radar */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-satisfaction" />
              Satisfaction par Aspect
            </CardTitle>
            <CardDescription>Évaluation détaillée (sur 5)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={satisfactionData.satisfactionParAspect}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="aspect" stroke="hsl(var(--muted-foreground))" />
                <PolarRadiusAxis angle={90} domain={[0, 5]} stroke="hsl(var(--muted-foreground))" />
                <Radar
                  name="Satisfaction"
                  dataKey="note"
                  stroke="hsl(var(--satisfaction))"
                  fill="hsl(var(--satisfaction))"
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Analyse des commentaires */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-satisfaction" />
              Analyse Sentimentale des Commentaires
            </CardTitle>
            <CardDescription>Répartition des retours clients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-2">
                {sentimentData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-2 rounded border">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded" style={{ backgroundColor: item.color }}></div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <span className="text-lg font-bold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card className="border-satisfaction/30 bg-satisfaction-light/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-satisfaction" />
            Points Forts & Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <h4 className="font-semibold text-green-600">✓ Points Forts</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>NPS de 72 (Excellent) en progression constante</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>Service client très apprécié (4.8/5)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>78% de commentaires positifs</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-orange-600">⚡ Actions Prioritaires</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">•</span>
                  <span>Réduire le taux de rebond du site web</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">•</span>
                  <span>Améliorer la perception des prix (4.1/5)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">•</span>
                  <span>Maintenir le temps de réponse email &lt; 4h</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SatisfactionDashboard;
