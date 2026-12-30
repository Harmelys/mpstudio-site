// Réglages du site Margaux Payen : c'est le seul fichier à modifier pour les dates, les liens et les tarifs.
window.MP = {
  instagram: "mp_cilstudio",
  whatsapp: "33782116835",          // numéro au format international, sans le 0 ni espaces
  email: "bonjour@mpstudiobeaute.fr",
  formEndpoint: "https://formspree.io/f/moewwowr",
  // "whatsapp" : les formulaires ouvrent WhatsApp avec le message prêt (pas d'envoi par mail)
  formMode: "email",
  adresse: ["302 avenue Simone Veil", "60280 Margny-lès-Compiègne"],

  // Pages de paiement des e-books (Systeme.io) : paiement par carte ou PayPal, PDF téléchargé tout de suite
  ebooks: {
    pack: "https://1729-bonjour.systeme.io/pack-ebooks",
    mapping: "https://1729-bonjour.systeme.io/ebook-mapping",
    clientes: "https://1729-bonjour.systeme.io/ebook-premieres-clientes",
    fidelite: "https://1729-bonjour.systeme.io/ebook-fidelisation",
    micro: "https://1729-bonjour.systeme.io/ebook-micro-entreprise"
  },

  // Agenda en ligne Cal.com : nom d'utilisateur une fois le compte créé (ex. "margaux-payen").
  // Tant que c'est vide, les boutons de réservation ouvrent WhatsApp avec un message pré-rempli.
  cal: "margauxpayen",
  // true une fois les prestations créées dans Cal.com avec les identifiants ci-dessous (sinon on affiche ta page Cal.com complète)
  calEvents: true,

  // Prestations : nom, détail, durée max, prix pose, prix remplissage, identifiant de l'événement Cal.com
  prestations: [
    ["Pose classique", "Cil à cil", "1 h 10", 50, 40, "pose-classique"],
    ["Cil à cil intense", "Cil à cil plus fourni", "1 h 10", 60, 45, "cil-a-cil-intense"],
    ["Pose mixte", "Cil à cil et volume", "1 h 10", 60, 45, "pose-mixte"],
    ["Effet mascara", "Wet effect", "1 h 10", 70, 55, "effet-mascara"],
    ["Volume russe", "Bouquets faits main", "1 h 30", 80, 60, "volume-russe"],
    ["Volume russe intense", "Bouquets plus denses", "1 h 30", 85, 60, "volume-russe-intense"],
    ["Fox eyes", "Regard étiré", "1 h 30", 90, 70, "fox-eyes"]
  ],

  // Autres soins, par catégorie : nom, prix, identifiant de l'événement Cal.com, durée
  soins: [
    { cat: "Sourcils", items: [
      ["Épilation au fil", 10, "epilation-fil", "15 min"],
      ["Restructuration, épilation, teinture henna brow", 40, "henna-brow", "45 min"],
      ["Browlift, épilation", 45, "browlift", "45 min"],
      ["Browlift, restructuration, épilation, teinture henna brow", 60, "browlift-henna-brow", "1 h"]
    ]},
    { cat: "Micropigmentation", items: [
      ["Candylips", 200, "candylips", "2 h 30"],
      ["Shading ombré", 200, "shading-ombre", "2 h 30"],
      ["Retouche fixatrice (1 mois)", 50, "retouche-fixatrice", "1 h 30"],
      ["Retouche annuelle shading", 90, "retouche-annuelle-shading", "2 h"]
    ]},
    { cat: "Blanchiment dentaire", items: [
      ["Séance blanchiment dentaire", 80, "blanchiment-dentaire", "1 h"],
      ["Retouche fixatrice blanchiment", 50, "retouche-blanchiment", "45 min"]
    ]}
  ],

  // Formations. acompte : pourcentage du prix payé à l'inscription.
  // paiement : liens de paiement Stripe de l'acompte, un par formule (vides tant qu'ils ne sont pas créés).
  // sessions : premier jour de chaque session (format AAAA-MM-JJ) et places restantes.
  acompte: 20,
  formations: {
    presentiel: {
      nom: "Formation débutante en présentiel",
      duree: "2 jours, samedi et dimanche",
      prix: { "sans kit": 790, "avec kit": 990 },
      paiement: { "sans kit": "", "avec kit": "" },
      sessions: [
        { date: "2027-02-20", places: 1 },
        { date: "2027-03-20", places: 1 },
        { date: "2027-03-27", places: 1 }
      ]
    },
    enligne: {
      nom: "Formation débutante en ligne",
      // false = inscriptions fermées (liste d'attente). Passer à true quand les vidéos sont en ligne.
      ouvert: false,
      prix: { "sans kit": 490, "avec kit": 650 },
      // pas d'acompte : paiement complet en 1, 2 ou 3 fois sans frais (liens par formule et par nombre de fois)
      fois: [1, 2, 3],
      paiement: { "sans kit": { 1: "", 2: "", 3: "" }, "avec kit": { 1: "", 2: "", 3: "" } }
    },
    // Masterclass wispy, wet effect et effet liner : un effet par journée (ou par module en ligne).
    // Kit possible pour toutes les formules ; avec ou sans kit, toutes les références matériel sont données.
    perfPresentiel: {
      nom: "Masterclass en présentiel (wispy, wet effect, effet liner)",
      duree: "1 journée par effet",
      prix: { "à la journée · sans kit": 390, "à la journée · avec kit": 450, "pack 3 journées · sans kit": 1090, "pack 3 journées · avec kit": 1250 },
      journees: ["Wispy", "Wet effect", "Effet liner"],
      paiement: {},
      // dates à ajouter ici, comme pour la débutante : { date: "2027-04-17", places: 1 }
      sessions: []
    },
    perfEnligne: {
      nom: "Masterclass en ligne (wispy, wet effect, effet liner)",
      // false = inscriptions fermées (liste d'attente). Passer à true quand les vidéos sont en ligne.
      ouvert: false,
      prix: { "un module · sans kit": 199, "un module · avec kit": 249, "pack 3 modules · sans kit": 549, "pack 3 modules · avec kit": 699 },
      journees: ["Wispy", "Wet effect", "Effet liner"],
      fois: [1, 2, 3],
      paiement: {}
    }
  }
};
