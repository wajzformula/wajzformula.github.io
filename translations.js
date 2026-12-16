/* ============================================================================
   translations.js  —  the French and German versions of the site.

   HOW THIS WORKS
   English lives in content.js and is the master copy. This file holds only
   the translated text, in the same shape. When a visitor picks Français or
   Deutsch, each line below replaces the matching English line.

   SO: if you change an English sentence in content.js, change the matching
   French and German line here too, or that one line stays in English.

   THE ORDER MATTERS. Inside "items", "bullets", "stats" and "groups", the
   first entry here replaces the first entry in content.js, the second
   replaces the second, and so on. Do not reorder one file without the other.

   ANYTHING YOU LEAVE OUT simply shows in English. That is safe — an
   untranslated line is better than a wrong one.

   NOT TRANSLATED ANYWHERE: your name, email addresses, file names, tool
   names (ANSYS Fluent, OpenFOAM, Python, MATLAB), institution names, and
   author names in the seminar entries.
   ========================================================================= */

const TRANSLATIONS = {

  /* =========================================================================
     FRANÇAIS
     ====================================================================== */
  fr: {
    meta: {
      title: "Muhammad Wajih Uddin — Systèmes d'écoulements multiphasiques",
      description: "Ingénieur en simulation numérique et en expérimentation, spécialisé en écoulements multiphasiques, transferts de chaleur et de masse et solveurs CFD."
    },

    nav: ["À propos", "Travaux", "Méthodes", "Contact"],

    hero: {
      lede: "Je modélise les écoulements où gaz, liquide et solide se déplacent ensemble, et j'écris les solveurs qui les calculent.",
      roleLine: "Systèmes d'écoulements multiphasiques, numériques et expérimentaux · CFD · transferts de chaleur et de masse",
      places: "Saint-Étienne, France",
      hint: "déplacez la souris pour perturber le champ",
      buttons: ["Télécharger le CV"]
    },

    about: {
      label: "À propos",
      heading: "Une physique que je peux défendre, un code que je peux exécuter",
      paragraphs: [
        "Je construis des modèles mathématiques de systèmes multiphasiques et je les valide expérimentalement. L'essentiel de mon travail se situe là où un fluide continu rencontre une phase dispersée.",
        "J'ai été formé comme ingénieur mécanicien à NED University à Karachi, puis j'ai rejoint le master Erasmus Mundus en systèmes d'écoulements multiphasiques, entre la TUM, le Politecnico di Torino et l'IMT Mines Saint-Étienne. Entre-temps, j'ai travaillé plusieurs mois à IFP Energies nouvelles sur le transport gaz–solide, à la centrale Lucky-Yunus, et j'ai réalisé mon mémoire au Fraunhofer ILT à Aix-la-Chapelle sur l'analyse CFD et l'optimisation d'un dispositif venturi d'acheminement de poudre à grande vitesse.",
        "Les problèmes qui m'intéressent demandent un modèle honnête sur ses hypothèses et malgré tout assez économe pour tourner."
      ],
      facts: [
        { label: "Basé à", value: "France" },
        { label: "Formation", value: "Master en systèmes d'écoulements multiphasiques numériques — TUM, PoliTo, Mines Saint-Étienne" },
        { label: "Financement", value: "Bourse Erasmus Mundus" },
        { label: "Outils", value: "Python, MATLAB, ANSYS Fluent, OpenFOAM" }
      ]
    },

    work: {
      label: "Travaux",
      heading: "Sélection de projets",
      intro: "Mémoires, stage et projets de cours, de solveurs écrits à partir de zéro à des études CFD industrielles.",
      items: [

        /* 1 — Fraunhofer ILT */
        {
          meta: "Mémoire de master · Fraunhofer ILT, Aix-la-Chapelle",
          title: "Modélisation et optimisation d'un commutateur de poudre venturi pour le dépôt de matière par laser",
          summary: "Une buse qui doit délivrer un jet de poudre de forme et de débit massique prévisibles à grande vitesse de gaz. Je l'ai caractérisée et optimisée par CFD tridimensionnelle couplée à la dynamique des particules, puis j'ai confronté le modèle au banc d'essai.",
          bullets: [
            "CFD tridimensionnelle de l'écoulement gazeux interne, couplée à une dynamique lagrangienne des particules",
            "Modélisation de la turbulence et du couplage particule–fluide sur toute la plage de fonctionnement",
            "Plan d'expériences couvrant les facteurs attendus comme influents sur l'acheminement",
            "Validation par rapport aux mesures réalisées sur le montage expérimental"
          ],
          tags: ["ANSYS Fluent", "Couplage particule–fluide", "Turbulence", "Plan d'expériences", "Validation expérimentale"],
          figures: ["champ de vitesse · le jet dévié vers la branche"]
        },

        /* 2 — IFPEN pneumatic transport */
        {
          meta: "Projet de groupe avec IFP Energies nouvelles · Master Multiphase",
          title: "Transport pneumatique de déchets plastiques et de biomasse",
          summary: "Les déchets plastiques et la biomasse sont acheminés par voie pneumatique vers les procédés aval, et c'est la perte de charge le long de la conduite qui détermine si l'installation fonctionne. Nous avons construit un modèle à deux fluides de dimension zéro qui estime rapidement la perte de charge et la fraction volumique solide, puis nous l'avons validé sur les essais de convoyage de Rautiainen et al.",
          bullets: [
            "Formulation à deux fluides avec bilans de quantité de mouvement pour le gaz et le solide, et frottement pariétal introduit par des paramètres ajustés",
            "Trois méthodes de résolution comparées : fsolve de SciPy, dichotomie et Newton–Raphson. Newton–Raphson converge le plus vite, la dichotomie est la plus stable",
            "Six lois de traînée implémentées : Richardson–Zaki, Ishii–Zuber, Ergun, Buyevich, ainsi que les corrélations non sphériques de Markauskas et de Yang/Ergun–Wen–Yu",
            "L'ajout d'un terme hydrostatique au bilan de quantité de mouvement supprime une sous-estimation systématique du gradient de pression",
            "Le modèle reproduit les tendances et la sensibilité aux variables du procédé, mais sous-estime la perte de charge absolue aux débits élevés"
          ],
          stats: [
            "plage de vitesse de fluide validée",
            "flux massique solide, kg/m²/s, sur sept chargements",
            "lois de traînée comparées sur les mêmes données"
          ],
          tags: ["Python", "Modèle à deux fluides", "Écoulement gaz–solide", "Lois de traînée"],
          figures: ["perte de charge · modèle et expérience · flux massiques"]
        },

        /* 3 — natural convection */
        {
          meta: "Dynamique numérique des fluides et des transferts thermiques",
          title: "Vérification et validation d'un solveur de convection",
          summary: "La convection naturelle dans une cavité carrée chauffée différentiellement est le cas de référence classique des écoulements induits par la flottabilité. Solveur écrit en formulation fonction de courant–vorticité sous l'approximation de Boussinesq, puis soumis à une étude complète de vérification et de validation.",
          bullets: [
            "Différences finies du second ordre sur une grille cartésienne structurée, menées à l'état stationnaire par un schéma pseudo-instationnaire avec relaxation",
            "Raffinement de maillage ; ordre de précision observé obtenu par extrapolation de Richardson",
            "Vérifié indépendamment des données de référence par un bilan énergétique fermé et par la symétrie du champ de vitesse",
            "Validé face à de Vahl Davis sur le nombre de Nusselt, la fonction de courant et les extrema de vitesse à Ra = 10³, 10⁴ et 10⁵"
          ],
          stats: [
            "écart maximal face à de Vahl Davis ; la plupart des grandeurs sous 1 %",
            "ordre de précision observé, pour 2 par construction",
            "erreur de symétrie et tolérance de convergence"
          ],
          tags: ["Différences finies", "Fonction de courant–vorticité", "Boussinesq", "Vérification et validation"],
          figures: ["norme de la vitesse et lignes de courant · Ra = 10⁴"]
        },

        /* 4 — particle streak velocimetry */
        {
          meta: "Mémoire de licence · NED University of Engineering and Technology",
          title: "Apprentissage automatique pour guider un solveur de vélocimétrie par traînées de particules",
          summary: "En vélocimétrie par traînées de particules, la trajectoire d'une particule est reconstruite à partir d'une seule image à longue exposition. Huit ajustements bornés par moindres carrés sont effectués pour chaque traînée, et le meilleur est retenu. Un classifieur a été étudié pour prédire la condition d'ajustement la plus favorable, ramenant le nombre d'ajustements de huit à un, tandis que l'estimation de la vitesse reste fondée sur le modèle physique.",
          bullets: [
            "Chaîne complète développée : un générateur MATLAB produit des traînées synthétiques à partir du vortex sphérique de Hill et d'écoulements accélérés, avec des trajectoires connues, étiquetées automatiquement par leur meilleure condition d'ajustement",
            "Conçue pour que la physique reste dans la boucle : le réseau ne fait que choisir l'ajustement à exécuter, de sorte que chaque vitesse provient encore du modèle d'intensité de traînée et demeure interprétable",
            "Implémentation de référence étendue : chaque traînée centrée dans une image de 512 × 512, l'enregistrement complet de l'ajustement conservé pour chaque traînée, et les trois erreurs relatives de vitesse reprises pour la validation",
            "Sélection de la condition formulée comme une classification d'images sur une base VGG16, avec le jeu de données, l'étiquetage et la chaîne d'évaluation construits intégralement",
            "La précision de classification n'est pas encore validée : la correspondance des étiquettes et l'équilibre des classes doivent d'abord être corrigés, tous deux identifiés lors d'une revue de code"
          ],
          stats: [
            "ajustements non linéaires par traînée, l'accélération visée par la méthode",
            "paramètres reconstruits par traînée par l'ajustement borné",
            "images à traînée unique produites par le générateur, chacune de trajectoire connue"
          ],
          tags: ["MATLAB", "Python", "Keras", "Apprentissage automatique", "Mesure d'écoulement"],
          figures: [
            "traînées réelles · écoulement autour d'un cylindre à embout, Re = 1280 · exposition courte (à gauche), longue (à droite)",
            "traînée synthétique d'entraînement · 512 × 512 px"
          ]
        },

        /* 5 — gear pump */
        {
          meta: "Projet de cours · Écoulements multiphasiques dans les systèmes industriels, TUM · équipe de 6",
          title: "Écoulement multiphasique et transport dans une pompe à engrenages",
          summary: "Une pompe à engrenages fonctionnant avec de l'huile aérée : 95 % d'huile et 5 % d'air entraîné, engrenages tournant à 125 rad/s. Nous l'avons simulée en régime instationnaire sous ANSYS Fluent avec un maillage dynamique, afin d'observer la redistribution de l'air pendant l'amorçage et de déterminer si les engrenages assurent une étanchéité suffisante pour refouler le mélange. J'ai réalisé le prétraitement : géométrie, domaine fluide, maillage et configuration du maillage dynamique dont dépend tout le calcul instationnaire.",
          bullets: [
            "Conversion de la CAO structurelle en un domaine fluide étanche : soustraction booléenne des solides d'engrenage au carter, suppression des détails non fonctionnels, réparation des angles vifs, défauts de modèle ramenés à zéro",
            "Division en trois zones de cellules (le carter et une par engrenage), car le maillage dynamique exige des zones distinctes pour porter des vitesses angulaires indépendantes",
            "Maillage triangulaire balayé pour un remaillage 2,5D, avec les échelles de longueur de remaillage et les limites d'obliquité réglées pour que le solveur supporte la fermeture des engrenages l'un sur l'autre",
            "Modèle de mélange avec vitesse de glissement, k-epsilon standard et traitement de paroi amélioré, PISO avec PRESTO! pour la pression, domaine initialisé en huile pour que la pompe démarre amorcée",
            "Maillage établi au regard de la résolution exigée par les jeux, en documentant les points où le budget de cellules disponible a constitué une limite"
          ],
          stats: [
            "vitesse des engrenages, avec 5 % d'air en volume à l'entrée",
            "jeu en tête de dent que le maillage devait résoudre",
            "zones de cellules construites pour que chaque engrenage porte sa propre vitesse angulaire"
          ],
          tags: ["ANSYS Fluent", "Modèle de mélange", "Maillage dynamique", "Remaillage 2,5D", "k-epsilon", "Prétraitement"],
          figures: ["norme de la vitesse · instants calculés sur une même échelle de couleurs"]
        }
      ]
    },

    methods: {
      label: "Méthodes",
      heading: "Ce avec quoi je travaille",
      groups: [
        { title: "Méthodes numériques", items: ["Méthode des volumes finis", "Simulation numérique directe", "Maillage dynamique et mouvement de corps rigide", "Études d'indépendance au maillage"] },
        { title: "Physique", items: ["Écoulement gaz solide", "Écoulement liquide liquide et interfacial", "Couplage particule fluide", "Modélisation de la turbulence", "Modélisation multi-échelle"] },
        { title: "Programmation", items: ["Python", "MATLAB", "C++", "LaTeX"] },
        { title: "Simulation et expérimentation", items: ["ANSYS Fluent", "OpenFOAM", "CAO", "Plans d'expériences", "Validation expérimentale"] }
      ]
    },

    talks: {
      label: "Séminaires",
      heading: "Séminaires suivis",
      items: [
        {
          title: "Analyse CFD des écoulements multiphasiques en milieux poreux pour la production d'hydrogène",
          venue: "Département des sciences appliquées et des technologies, Turin",
          note: "Modélisation CFD des écoulements multiphasiques en milieux poreux pour électrolyseurs PEM et AEM sous OpenFOAM : indépendance au maillage, validation expérimentale, et influence des propriétés du milieu poreux sur le rendement de l'électrolyseur."
        },
        {
          title: "Atomisation REP et synthèse de particules de combustible nucléaire",
          note: "R&D industrielle sur le procédé d'atomisation REP pour la synthèse de particules UMo destinées aux réacteurs de recherche, et rôle de la collaboration entre le monde académique et l'industrie dans les procédés de matériaux avancés."
        }
      ]
    },

    logos: {
      label: "Institutions",
      heading: "Où j'ai étudié et travaillé"
    },

    contact: {
      label: "Contact",
      heading: "Parlons écoulements",
      intro: "Je suis ouvert aux propositions de postes de recherche, de travaux de simulation, ou à toute question sur les projets ci-dessus.",
      links: [
        { label: "E-mail" },
        { label: "Académique" }
      ]
    }
  },

  /* =========================================================================
     DEUTSCH
     ====================================================================== */
  de: {
    meta: {
      title: "Muhammad Wajih Uddin — Mehrphasenströmungssysteme",
      description: "Ingenieur für numerische Simulation und Experiment, mit Schwerpunkt Mehrphasenströmung, Wärme- und Stofftransport sowie CFD-Löser."
    },

    nav: ["Über mich", "Projekte", "Methoden", "Kontakt"],

    hero: {
      lede: "Ich modelliere Strömungen, in denen sich Gas, Flüssigkeit und Feststoff gemeinsam bewegen, und schreibe die Löser, die sie berechnen.",
      roleLine: "Numerische und experimentelle Mehrphasenströmungssysteme · CFD · Wärme- und Stofftransport",
      places: "Saint-Étienne, Frankreich",
      hint: "Maus bewegen, um das Feld zu stören",
      buttons: ["Lebenslauf herunterladen"]
    },

    about: {
      label: "Über mich",
      heading: "Physik, die ich vertreten kann, Code, den ich ausführen kann",
      paragraphs: [
        "Ich entwickle mathematische Modelle mehrphasiger Systeme und validiere sie experimentell. Der größte Teil meiner Arbeit liegt dort, wo ein kontinuierliches Fluid auf eine disperse Phase trifft.",
        "Ich wurde als Maschinenbauingenieur an der NED University in Karachi ausgebildet und wechselte anschließend in den Erasmus-Mundus-Masterstudiengang für Mehrphasenströmungssysteme, mit Stationen an der TUM, am Politecnico di Torino und an der IMT Mines Saint-Étienne. Dazwischen arbeitete ich mehrere Monate bei IFP Energies nouvelles am Gas-Feststoff-Transport, im Kraftwerk Lucky-Yunus, und schrieb meine Masterarbeit am Fraunhofer ILT in Aachen über CFD- und Optimierungsanalysen einer Hochgeschwindigkeits-Venturi-Pulverzuführung.",
        "Die Probleme, die mich interessieren, verlangen ein Modell, das seine Annahmen offenlegt und trotzdem effizient genug bleibt, um gerechnet zu werden."
      ],
      facts: [
        { label: "Standort", value: "Frankreich" },
        { label: "Studium", value: "M.Sc. Numerische Mehrphasenströmungssysteme — TUM, PoliTo, Mines Saint-Étienne" },
        { label: "Förderung", value: "Erasmus-Mundus-Stipendium" },
        { label: "Werkzeuge", value: "Python, MATLAB, ANSYS Fluent, OpenFOAM" }
      ]
    },

    work: {
      label: "Projekte",
      heading: "Ausgewählte Projekte",
      intro: "Abschlussarbeiten, Praktikum und Studienprojekte, von selbst geschriebenen Lösern bis zu industriellen CFD-Studien.",
      items: [

        /* 1 — Fraunhofer ILT */
        {
          meta: "Masterarbeit · Fraunhofer ILT, Aachen",
          title: "Modellierung und Optimierung eines Venturi-Pulverschalters für das Laserauftragschweißen",
          summary: "Eine Düse, die bei hoher Gasgeschwindigkeit einen Pulverstrahl mit vorhersagbarer Form und vorhersagbarem Massenstrom liefern muss. Ich habe sie mit dreidimensionaler CFD in Kopplung mit Partikeldynamik charakterisiert und optimiert und das Modell anschließend am Prüfstand überprüft.",
          bullets: [
            "Dreidimensionale CFD der inneren Gasströmung, gekoppelt mit Lagrangescher Partikeldynamik",
            "Modellierung von Turbulenz und Partikel-Fluid-Kopplung über den gesamten Betriebsbereich",
            "Statistische Versuchsplanung über die Faktoren, die die Zuführung voraussichtlich beeinflussen",
            "Validierung anhand der Messungen am Versuchsaufbau"
          ],
          tags: ["ANSYS Fluent", "Partikel-Fluid-Kopplung", "Turbulenz", "Versuchsplanung", "Experimentelle Validierung"],
          figures: ["Geschwindigkeitsfeld · der in den Abzweig umgelenkte Strahl"]
        },

        /* 2 — IFPEN pneumatic transport */
        {
          meta: "Gruppenprojekt mit IFP Energies nouvelles · Multiphase-Master",
          title: "Pneumatischer Transport von Kunststoffabfällen und Biomasse",
          summary: "Kunststoffabfälle und Biomasse werden pneumatisch zur Weiterverarbeitung gefördert, und der Druckverlust entlang der Leitung entscheidet darüber, ob die Anlage funktioniert. Wir haben ein nulldimensionales Zweifluidmodell aufgebaut, das Druckverlust und Feststoffvolumenanteil schnell abschätzt, und es an den Förderversuchen von Rautiainen et al. validiert.",
          bullets: [
            "Zweifluidansatz mit Impulsbilanzen für Gas und Feststoff sowie Wandreibung über angepasste Parameter",
            "Drei Lösungsverfahren verglichen: SciPy fsolve, Bisektion und Newton–Raphson. Newton–Raphson konvergierte am schnellsten, die Bisektion war am stabilsten",
            "Sechs Widerstandsgesetze implementiert: Richardson–Zaki, Ishii–Zuber, Ergun, Buyevich sowie die nichtsphärischen Korrelationen von Markauskas und Yang/Ergun–Wen–Yu",
            "Ein in die Impulsbilanz aufgenommener hydrostatischer Term beseitigte eine systematische Unterschätzung des Druckgradienten",
            "Das Modell gibt die Trends und die Empfindlichkeit gegenüber Prozessgrößen wieder, unterschätzt aber den absoluten Druckverlust bei hohen Durchflüssen"
          ],
          stats: [
            "validierter Bereich der Fluidgeschwindigkeit",
            "Feststoffmassenstrom, kg/m²/s, über sieben Beladungen",
            "Widerstandsgesetze an denselben Daten verglichen"
          ],
          tags: ["Python", "Zweifluidmodell", "Gas-Feststoff-Strömung", "Widerstandsgesetze"],
          figures: ["Druckverlust · Modell und Experiment · Massenströme"]
        },

        /* 3 — natural convection */
        {
          meta: "Numerische Thermo-Fluiddynamik",
          title: "Verifizierung und Validierung eines Konvektionslösers",
          summary: "Die natürliche Konvektion in einem differenziell beheizten quadratischen Hohlraum ist der klassische Referenzfall für auftriebsgetriebene Strömungen. Der Löser wurde in der Stromfunktion-Wirbelstärke-Formulierung unter der Boussinesq-Approximation geschrieben und anschließend einer vollständigen Verifizierungs- und Validierungsstudie unterzogen.",
          bullets: [
            "Finite Differenzen zweiter Ordnung auf einem strukturierten kartesischen Gitter, über ein pseudo-instationäres Verfahren mit Relaxation in den stationären Zustand geführt",
            "Netzverfeinerung; beobachtete Genauigkeitsordnung über Richardson-Extrapolation bestimmt",
            "Unabhängig von Referenzdaten verifiziert über eine geschlossene Energiebilanz und über die Symmetrie des Geschwindigkeitsfeldes",
            "Validiert gegen de Vahl Davis anhand der Nusselt-Zahl, der Stromfunktion und der Geschwindigkeitsextrema bei Ra = 10³, 10⁴ und 10⁵"
          ],
          stats: [
            "größte Abweichung gegenüber de Vahl Davis; die meisten Größen unter 1 %",
            "beobachtete Genauigkeitsordnung, gegenüber 2 nach Konstruktion",
            "Symmetriefehler und Konvergenztoleranz"
          ],
          tags: ["Finite Differenzen", "Stromfunktion-Wirbelstärke", "Boussinesq", "Verifizierung und Validierung"],
          figures: ["Geschwindigkeitsbetrag und Stromlinien · Ra = 10⁴"]
        },

        /* 4 — particle streak velocimetry */
        {
          meta: "Bachelorarbeit · NED University of Engineering and Technology",
          title: "Maschinelles Lernen zur Steuerung eines Particle-Streak-Velocimetry-Lösers",
          summary: "In der Particle Streak Velocimetry wird die Bahn eines Teilchens aus einer einzigen Langzeitbelichtung rekonstruiert. Für jede Teilchenspur werden acht beschränkte Least-Squares-Anpassungen durchgeführt und die beste ausgewählt. Untersucht wurde ein Klassifikator, der die günstigste Anpassungsbedingung vorhersagt und damit die Zahl der Anpassungen von acht auf eine senkt, während die Geschwindigkeitsbestimmung weiterhin auf dem physikalischen Modell beruht.",
          bullets: [
            "Vollständige Pipeline aufgebaut: Ein MATLAB-Generator erzeugt synthetische Teilchenspuren aus dem sphärischen Hill-Wirbel und aus beschleunigten Strömungen mit bekannten Bahnen, automatisch mit ihrer besten Anpassungsbedingung etikettiert",
            "So ausgelegt, dass die Physik im Kreis bleibt: Das Netz wählt lediglich aus, welche Anpassung ausgeführt wird, sodass jede Geschwindigkeit weiterhin aus dem Intensitätsmodell der Spur stammt und interpretierbar bleibt",
            "Referenzimplementierung erweitert: jede Spur in einem Bild von 512 × 512 zentriert, der vollständige Anpassungsdatensatz je Spur gespeichert und die drei relativen Geschwindigkeitsfehler für die Validierung mitgeführt",
            "Auswahl der Bedingung als Bildklassifikation über eine VGG16-Basis formuliert, mit vollständig selbst aufgebautem Datensatz, Etikettierung und Auswertungspfad",
            "Die Klassifikationsgenauigkeit ist noch nicht validiert: Zuerst müssen die Label-Zuordnung und die Klassenbalance korrigiert werden, beide in einem Code-Review identifiziert"
          ],
          stats: [
            "nichtlineare Anpassungen je Spur, die angestrebte Beschleunigung",
            "Parameter, die die beschränkte Anpassung je Spur rekonstruiert",
            "Einzelspur-Bilder, die der Generator ausgibt, jedes mit bekannter Bahn"
          ],
          tags: ["MATLAB", "Python", "Keras", "Maschinelles Lernen", "Strömungsmesstechnik"],
          figures: [
            "reale Teilchenspuren · Strömung um einen Zylinder mit Kappe, Re = 1280 · kurze Belichtung (links), lange (rechts)",
            "synthetische Trainingsspur · 512 × 512 px"
          ]
        },

        /* 5 — gear pump */
        {
          meta: "Studienprojekt · Mehrphasenströmung in technischen Systemen, TUM · Team von 6",
          title: "Mehrphasenströmung und Transport in einer rotierenden Zahnradpumpe",
          summary: "Eine Zahnradpumpe mit belüftetem Öl: 95 % Öl und 5 % mitgeführte Luft, Zahnräder mit 125 rad/s. Wir haben sie instationär in ANSYS Fluent mit einem dynamischen Netz simuliert, um zu sehen, wie sich die Luft beim Ansaugen umverteilt und ob die Zahnräder dicht genug abschließen, um das Gemisch zu fördern. Ich habe die Vorverarbeitung übernommen: Geometrie, Fluiddomäne, Netz und die Konfiguration des dynamischen Netzes, von der die gesamte instationäre Rechnung abhängt.",
          bullets: [
            "Strukturelle CAD-Geometrie in eine dichte Fluiddomäne überführt: boolesche Subtraktion der Zahnradkörper vom Gehäuse, Entfernung nicht funktionaler Details, Reparatur scharfer Winkel, Modellfehler auf null gebracht",
            "Aufteilung in drei Zellzonen (Gehäuse und je eine pro Zahnrad), da das dynamische Netz getrennte Zonen für unabhängige Winkelgeschwindigkeiten benötigt",
            "Gesweeptes Dreiecksnetz für 2,5D-Neuvernetzung, mit Längenmaßstäben und Schiefegrenzen so eingestellt, dass der Löser das Schließen der Zahnräder übersteht",
            "Mischungsmodell mit Schlupfgeschwindigkeit, Standard-k-Epsilon mit erweiterter Wandbehandlung, PISO mit PRESTO! für den Druck, Domäne mit Öl initialisiert, damit die Pumpe gefüllt startet",
            "Netz an der von den Spalten geforderten Auflösung ausgerichtet und dokumentiert, wo das verfügbare Zellbudget die Grenze setzte"
          ],
          stats: [
            "Drehzahl der Zahnräder, bei 5 % Luftanteil am Eintritt",
            "Kopfspiel, das das Netz auflösen musste",
            "Zellzonen, damit jedes Zahnrad seine eigene Winkelgeschwindigkeit trägt"
          ],
          tags: ["ANSYS Fluent", "Mischungsmodell", "Dynamisches Netz", "2,5D-Neuvernetzung", "k-epsilon", "Vorverarbeitung"],
          figures: ["Geschwindigkeitsbetrag · berechnete Zeitpunkte auf einer gemeinsamen Farbskala"]
        }
      ]
    },

    methods: {
      label: "Methoden",
      heading: "Womit ich arbeite",
      groups: [
        { title: "Numerische Methoden", items: ["Finite-Volumen-Methode", "Direkte numerische Simulation", "Dynamisches Netz und Starrkörperbewegung", "Netzunabhängigkeitsstudien"] },
        { title: "Physik", items: ["Gas Feststoff Strömung", "Flüssig flüssig und Grenzflächenströmung", "Partikel Fluid Kopplung", "Turbulenzmodellierung", "Mehrskalenmodellierung"] },
        { title: "Programmierung", items: ["Python", "MATLAB", "C++", "LaTeX"] },
        { title: "Simulation und Experiment", items: ["ANSYS Fluent", "OpenFOAM", "CAD", "Versuchsplanung", "Experimentelle Validierung"] }
      ]
    },

    talks: {
      label: "Seminare",
      heading: "Besuchte Vorträge",
      items: [
        {
          title: "CFD-Analyse von Mehrphasenströmungen in porösen Medien für die Wasserstofferzeugung",
          venue: "Institut für Angewandte Wissenschaft und Technologie, Turin",
          note: "CFD-Modellierung von Mehrphasenströmungen in porösen Medien für PEM- und AEM-Elektrolyseure in OpenFOAM: Netzunabhängigkeit, experimentelle Validierung und der Einfluss der Eigenschaften poröser Medien auf den Wirkungsgrad des Elektrolyseurs."
        },
        {
          title: "REP-Zerstäubung und Synthese von Kernbrennstoffpartikeln",
          note: "Industrielle Forschung und Entwicklung zum REP-Zerstäubungsverfahren für die Synthese von UMo-Partikeln für Forschungsreaktoren und die Rolle der Zusammenarbeit zwischen Hochschule und Industrie bei der Verarbeitung fortschrittlicher Werkstoffe."
        }
      ]
    },

    logos: {
      label: "Institutionen",
      heading: "Wo ich studiert und gearbeitet habe"
    },

    contact: {
      label: "Kontakt",
      heading: "Sprechen wir über Strömungen",
      intro: "Ich freue mich über Anfragen zu Forschungsstellen, Simulationsprojekten oder zu einem der Projekte oben.",
      links: [
        { label: "E-Mail" },
        { label: "Akademisch" }
      ]
    }
  }
};

window.TRANSLATIONS = TRANSLATIONS;
