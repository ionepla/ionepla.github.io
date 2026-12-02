/* The list of recommendations, shared by the Connections page and the home page.
   One entry per recommendation: topic (creates the filter), name, url, one-sentence note.
   The Connections page sorts it A-Z; add new entries anywhere in the list. */
const ITEMS = [
  { topic: "Healthcare", name: "Dr. med. Jana Schader", url: "https://ts.ethz.ch/media---events/2026/08/turning-clinical-questions-into-medical-innovation-jana-schaders-medlab-fellowship-journey.html", note: "Spine surgeon and researcher rethinking spinal fusion" },
  { topic: "Healthcare", name: "Impulse Podcast", url: "https://www.impulsepodcast.com/", note: "Conversations with people shaping medical progress" },
  { topic: "Healthcare", name: "Insula Care", url: "https://www.insulacare.ch/", note: "Neuroscience-led care for stress, burnout, and depression" },
  { topic: "Art", name: "AFF", url: "https://albertofriasfernandez.com/", note: "Clever prints and a sense of humor" },
  { topic: "Art", name: "Manon Poffet", url: "http://manonpoffet.com/", note: "Creative force of nature" },
  { topic: "Music", name: "Kic Barroc", url: "https://www.kicbarrocmusic.com/", note: "Jazz pianist and composer" },
  { topic: "Music", name: "The Listening Room Zürich", url: "https://thelisteningroomzurich.com/", note: "Intimate live music nights with young local artists" },
  { topic: "Law", name: "Stauber Anwaltskanzlei", url: "https://www.stauber-anwaltskanzlei.ch/", note: "Criminal law, inheritance law, and mediation" },
  { topic: "Law", name: "AR Legal", url: "https://arlegalandorra.com/", note: "Corporate, startup, and pharmaceutical law" },
  { topic: "Food & Drink", name: "Domaine Mugnier", url: "https://mugnier.fr/", note: "Delightful Burgundy from Chambolle-Musigny" },
  { topic: "Publishing", name: "Nadim Sadek", url: "https://nadimsadek.com/", note: "Author and founder on creativity and AI" },
  { topic: "Sports", name: "Felix Oberle Racing", url: "https://felixoberle.com/en/home-en/", note: "Swiss solo ocean racer" },
  { topic: "Tech", name: "Vertalis", url: "https://www.vertalis.ai/", note: "AI platform for manufacturing operations data" },
  { topic: "Healthcare", name: "Biopharma Operations Ramblings", url: "https://www.linkedin.com/newsletters/biopharma-operations-ramblings-7331653266260258816/", note: "Witty reflections on biopharma operations" },
  { topic: "Environment", name: "Elliott Wright", url: "https://potrerogroup.com/#our-team", note: "Conservation leader involved in education" },
  { topic: "Publishing", name: "Arantza Larrauri", url: "https://arantzalarrauri.es/", note: "Poet and storyteller, author and publisher" },
  { topic: "Sports", name: "Kettlebuddy", url: "https://kettlebuddy.app/", note: "Home workouts planned for you, no subscription, no ads, no costs" },
  { topic: "Food & Drink", name: "Hüt&Morn", url: "https://www.huetundmorn.ch/", note: "Great cocktails, design, comfort, and good company" },
  { topic: "Sports", name: "Salao Watersports", url: "https://salaowatersportsfuerte.com/", note: "Kitesurf and watersports courses and rental in Fuerteventura" }
];
