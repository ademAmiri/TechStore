// Données de démonstration pour TechStore - Méthodologie GIMSI

export const rentabiliteData = {
  margeNette: [
    { mois: "Jan 2024", marge: 3.2 },
    { mois: "Fév 2024", marge: 3.1 },
    { mois: "Mar 2024", marge: 3.4 },
    { mois: "Avr 2024", marge: 3.6 },
    { mois: "Mai 2024", marge: 3.5 },
    { mois: "Juin 2024", marge: 3.8 },
    { mois: "Juil 2024", marge: 3.9 },
    { mois: "Août 2024", marge: 4.0 },
    { mois: "Sep 2024", marge: 4.1 },
    { mois: "Oct 2024", marge: 4.2 },
    { mois: "Nov 2024", marge: 4.3 },
    { mois: "Déc 2024", marge: 4.5 },
  ],
  objectifMarge: 5.0,
  margeActuelle: 4.5,
  
  caCharges: [
    { periode: "T1 2024", ca: 2800000, charges: 2710400 },
    { periode: "T2 2024", ca: 3100000, charges: 2983600 },
    { periode: "T3 2024", ca: 3300000, charges: 3168000 },
    { periode: "T4 2024", ca: 3500000, charges: 3342500 },
  ],

  structureCharges: [
    { categorie: "Personnel", montant: 4200000, pourcentage: 35 },
    { categorie: "Marchandises", montant: 5400000, pourcentage: 45 },
    { categorie: "Logistique", montant: 1200000, pourcentage: 10 },
    { categorie: "Marketing", montant: 720000, pourcentage: 6 },
    { categorie: "Autres", montant: 480000, pourcentage: 4 },
  ],

  ruptureStock: [
    { mois: "Jan", taux: 12.0, cout: 45000 },
    { mois: "Fév", taux: 11.5, cout: 43000 },
    { mois: "Mar", taux: 10.8, cout: 41000 },
    { mois: "Avr", taux: 9.5, cout: 38000 },
    { mois: "Mai", taux: 8.2, cout: 35000 },
    { mois: "Juin", taux: 7.5, cout: 32000 },
    { mois: "Juil", taux: 6.8, cout: 29000 },
    { mois: "Août", taux: 6.0, cout: 26000 },
    { mois: "Sep", taux: 5.5, cout: 24000 },
    { mois: "Oct", taux: 4.8, cout: 21000 },
    { mois: "Nov", taux: 4.2, cout: 19000 },
    { mois: "Déc", taux: 3.8, cout: 17000 },
  ],

  produitsRupture: [
    { produit: "iPhone 15 Pro", occurrences: 45, impactCA: 180000 },
    { produit: "MacBook Air M3", occurrences: 38, impactCA: 152000 },
    { produit: "Samsung Galaxy S24", occurrences: 32, impactCA: 96000 },
    { produit: "iPad Pro", occurrences: 28, impactCA: 84000 },
    { produit: "AirPods Pro", occurrences: 25, impactCA: 50000 },
    { produit: "Dell XPS 15", occurrences: 22, impactCA: 88000 },
  ],

  fournisseurs: [
    { fournisseur: "Apple", delai: 5, fiabilite: 95 },
    { fournisseur: "Samsung", delai: 7, fiabilite: 90 },
    { fournisseur: "Dell", delai: 10, fiabilite: 85 },
    { fournisseur: "HP", delai: 8, fiabilite: 88 },
    { fournisseur: "Lenovo", delai: 12, fiabilite: 82 },
  ],

  alertesStock: [
    { produit: "iPhone 15 Pro", stockActuel: 12, seuil: 50, statut: "critique" },
    { produit: "MacBook Air M3", stockActuel: 25, seuil: 40, statut: "alerte" },
    { produit: "AirPods Pro", stockActuel: 45, seuil: 80, statut: "alerte" },
    { produit: "iPad Pro", stockActuel: 18, seuil: 35, statut: "critique" },
    { produit: "Galaxy S24", stockActuel: 30, seuil: 45, statut: "alerte" },
  ],
};

export const croissanceData = {
  caTrimestriel: [
    { trimestre: "T1 2024", ca: 2800000, objectif: 2500000 },
    { trimestre: "T2 2024", ca: 3100000, objectif: 2800000 },
    { trimestre: "T3 2024", ca: 3300000, objectif: 3100000 },
    { trimestre: "T4 2024", ca: 3500000, objectif: 3300000 },
    { trimestre: "T1 2025", ca: 3800000, objectif: 3500000 },
    { trimestre: "T2 2025", ca: 4200000, objectif: 3900000 },
  ],

  caParCanal: [
    { canal: "Boutique physique", ca: 6800000, evolution: 12 },
    { canal: "E-commerce", ca: 4500000, evolution: 35 },
    { canal: "Marketplace", ca: 1200000, evolution: 45 },
    { canal: "B2B", ca: 200000, evolution: 28 },
  ],

  caParCategorie: [
    { categorie: "Smartphones", valeur: 5200000, part: 41 },
    { categorie: "Ordinateurs", valeur: 3800000, part: 30 },
    { categorie: "Accessoires", valeur: 2100000, part: 17 },
    { categorie: "Tablettes", valeur: 1500000, part: 12 },
  ],

  objectifCroissance: 40,
  croissanceActuelle: 28,
  caBase: 12700000,
  caObjectif: 17780000,
};

export const satisfactionData = {
  npsEvolution: [
    { mois: "Jan", nps: 42, promoteurs: 58, detracteurs: 16 },
    { mois: "Fév", nps: 45, promoteurs: 60, detracteurs: 15 },
    { mois: "Mar", nps: 48, promoteurs: 62, detracteurs: 14 },
    { mois: "Avr", nps: 52, promoteurs: 65, detracteurs: 13 },
    { mois: "Mai", nps: 55, promoteurs: 67, detracteurs: 12 },
    { mois: "Juin", nps: 58, promoteurs: 69, detracteurs: 11 },
    { mois: "Juil", nps: 60, promoteurs: 70, detracteurs: 10 },
    { mois: "Août", nps: 62, promoteurs: 72, detracteurs: 10 },
    { mois: "Sep", nps: 65, promoteurs: 74, detracteurs: 9 },
    { mois: "Oct", nps: 67, promoteurs: 75, detracteurs: 8 },
    { mois: "Nov", nps: 70, promoteurs: 77, detracteurs: 7 },
    { mois: "Déc", nps: 72, promoteurs: 79, detracteurs: 7 },
  ],

  npsActuel: 72,
  
  tempsReponse: [
    { canal: "Email", temps: 4.2, objectif: 6 },
    { canal: "Téléphone", temps: 2.8, objectif: 3 },
    { canal: "Chat", temps: 1.5, objectif: 2 },
    { canal: "Réseaux sociaux", temps: 3.5, objectif: 4 },
  ],

  satisfactionParAspect: [
    { aspect: "Qualité produits", note: 4.6, reponses: 1250 },
    { aspect: "Prix", note: 4.1, reponses: 1250 },
    { aspect: "Service client", note: 4.8, reponses: 1250 },
    { aspect: "Livraison", note: 4.5, reponses: 1250 },
    { aspect: "Site web", note: 4.3, reponses: 1250 },
  ],

  commentairesPositifs: 78,
  commentairesNegatifs: 8,
  commentairesNeutres: 14,
};

export const digitalData = {
  caEcommerce: [
    { mois: "Jan", ca: 320000, pourcentage: 28 },
    { mois: "Fév", ca: 345000, pourcentage: 30 },
    { mois: "Mar", ca: 380000, pourcentage: 32 },
    { mois: "Avr", ca: 410000, pourcentage: 33 },
    { mois: "Mai", ca: 445000, pourcentage: 35 },
    { mois: "Juin", ca: 475000, pourcentage: 36 },
    { mois: "Juil", ca: 510000, pourcentage: 38 },
    { mois: "Août", ca: 530000, pourcentage: 39 },
    { mois: "Sep", ca: 565000, pourcentage: 40 },
    { mois: "Oct", ca: 595000, pourcentage: 42 },
    { mois: "Nov", ca: 625000, pourcentage: 43 },
    { mois: "Déc", ca: 680000, pourcentage: 45 },
  ],

  conversionDigitale: [
    { metrique: "Taux de conversion", valeur: 3.8, objectif: 4.5 },
    { metrique: "Panier moyen", valeur: 285, objectif: 320 },
    { metrique: "Visiteurs uniques", valeur: 125000, objectif: 150000 },
    { metrique: "Taux rebond", valeur: 42, objectif: 35 },
  ],

  adoptionServices: [
    { service: "Click & Collect", adoption: 35, utilisation: 4200 },
    { service: "Livraison express", adoption: 28, utilisation: 3360 },
    { service: "Programme fidélité", adoption: 52, utilisation: 6240 },
    { service: "App mobile", adoption: 42, utilisation: 5040 },
    { service: "Chat en ligne", adoption: 38, utilisation: 4560 },
  ],

  traficSite: [
    { source: "Direct", visiteurs: 42000, conversions: 1680 },
    { source: "Recherche organique", visiteurs: 38000, conversions: 1520 },
    { source: "Réseaux sociaux", visiteurs: 28000, conversions: 840 },
    { source: "Publicité", visiteurs: 12000, conversions: 600 },
    { source: "Email", visiteurs: 5000, conversions: 300 },
  ],

  pourcentageDigital: 45,
  objectifDigital: 60,
};
