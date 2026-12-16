/* ============================================================================
   content.js  —  THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Everything you see on the website is written here. Change the text between
   the quote marks, save, and the site updates.

   FOUR RULES. If something breaks, it is almost always one of these:
     1. Keep the quote marks "" around every piece of text.
     2. Keep the comma , at the end of every line that has one.
     3. To use a quote mark inside text, write it as \"  (backslash first).
     4. Never delete a { } or [ ] bracket.

   TO ADD AN IMAGE: upload the file into the assets/ folder, then write its
   name here, like:  "assets/my-picture.jpg"
   TO REMOVE AN IMAGE: leave it empty, like:  ""

   TO DELETE AN ITEM (a project, a job, a link): delete everything from its
   opening {  to its closing },  including both brackets.
   TO ADD ONE: copy an existing item from its {  to its },  and paste it
   directly below, then change the text.
   ========================================================================= */

const CONTENT = {

  /* ---------------------------------------------------------------------
     1. BROWSER TAB AND SEARCH RESULTS
     --------------------------------------------------------------------- */
  meta: {
    title: "Muhammad Wajih Uddin — Multiphase Flow Systems",
    description: "Computational & Experimental engineer working on multiphase flow, heat mass transport and CFD solvers.",
    // Shown in the top-left corner of the navigation bar.
    wordmark: "Wajih",

    // Your profile picture, top left. Upload it to assets/ and name it here.
    // A square photo works best. Leave as "" to show no picture.
    avatar: "assets/profile picture.png",
    avatarAlt: "Muhammad Wajih Uddin"
  },

  /* ---------------------------------------------------------------------
     2. NAVIGATION — the links in the bar at the top.
        "id" must match the section it jumps to. Don't change the ids
        unless you know what you're doing; change the "label" freely.
     --------------------------------------------------------------------- */
  nav: [
    { label: "About",      id: "about" },
    { label: "Work",       id: "work" },
   // { label: "Experience", id: "experience" },
    { label: "Methods",    id: "methods" },
    { label: "Contact",    id: "contact" }
  ],

  /* ---------------------------------------------------------------------
     3. HERO — the first screen, with the moving field behind it.
     --------------------------------------------------------------------- */
  hero: {
    name: "Muhammad Wajih Uddin",
    // One sentence. Keep it plain enough that a non-specialist understands it.
    lede: "I model flows where gas, liquid and solid move together, and write the solvers that run them.",
    // A quiet line under the sentence.
    roleLine: "Computational & Experimental Multiphase Flow systems, CFD, and Heat Mass Transport",
    places: "St Etienne, France",

    // The large round photo on the right of the first screen.
    // The same file as the small one top left is fine. "" hides it.
    portrait: "assets/profile picture.png",
    portraitAlt: "Muhammad Wajih Uddin",

    buttons: [
      { label: "Download CV",  href: "assets/CV.pdf" }
    ],
    // Tells visitors the background reacts to them. Keep it short.
    hint: "move to disturb the field"
  },

  /* ---------------------------------------------------------------------
     4. ABOUT
     --------------------------------------------------------------------- */
  about: {
    label: "About",
    heading: "Physics I can defend, code I can run",
    paragraphs: [
      "I build and validate experimentally the mathematical models of multiphase systems. Most of my work sits where a continuous fluid meets a dispersed phase",
      "I trained as a mechanical engineer at NED University in Karachi, then joined the Erasmus Mundus master's in Multiphase Flow Systems, studying across TUM, Politecnico di Torino and IMT Mines Saint-Étienne. Between them I spent months at IFP Energies nouvelles on gas–solid transport, at Lucky-Yunus Power plant, and wrote my thesis at Fraunhofer ILT in Aachen on CFD and optimiaztion analyses on high speed venturi powder delivery device.",
      "The problems I like need a model that is honest about its assumptions and still cheap enough to run."
    ],
    // The short facts column on the right. Add or remove rows freely.
    facts: [
      { label: "Based in",   value: "France" },
      { label: "Studying",   value: "MSc Computational Multiphase Flow Systems — TUM, PoliTo, Mines Saint-Étienne" },
      { label: "Funded by",  value: "Erasmus Mundus scholarship" },
      { label: "Working in", value: "Python, MATLAB, ANSYS Fluent, OpenFOAM" }
    ],
    // Your photo. Upload to assets/ and put the filename here, or leave "" for none.
    portrait: "",
    portraitAlt: "Portrait of Muhammad Wajih Uddin"
  },

  /* ---------------------------------------------------------------------
     5. WORK — your projects. The most important section on the site.

        Each project has:
          meta     a short line: what kind of work, where, when
          title    the project name
          summary  2–3 sentences: what the problem was and what you did
          figure   a picture, GIF or video of your results. For more than one,
                   wrap them in square brackets:  figure: [ { ... }, { ... } ]
                   .jpg .png .webp  -> still image
                   .gif             -> animates by itself
                   .mp4 .webm       -> plays silently on a loop, no controls
                   leave src: "" for no picture at all.
                   For video you can also add  poster: "assets/still.jpg"
          bullets  the specific things you did — methods, not adjectives
          stats    two or three hard numbers. These carry more weight than
                   any sentence on the page. Written as:
                     stats: [
                       { value: "2.1 M", label: "mesh elements after grid convergence" },
                       { value: "\u00b14%",   label: "against experimental pressure drop" }
                     ]
          diagram  shown only when there is no picture: a few short lines of
                   notation standing in for the figure. Delete it once you
                   upload a real figure.
          tags     short labels at the bottom of the card
     --------------------------------------------------------------------- */
  work: {
    label: "Work",
    heading: "Highlights",
    intro: "Thesis, placement and course work, from solvers in scratch to industrial CFD studies.",
    items: [

      {
        meta: "Master's thesis · Fraunhofer ILT, Aachen · Apr–Sep 2026",
        title: "Modelling and Optimization of Fluidic Venturi Powder Switch for Laser Material Deposition",
        summary: "A nozzle that has to deliver a powder stream with a predictable shape and mass flow at high gas velocity. I characterized and optimized it with 3D CFD coupled to particle dynamics, then checked the model against the physical rig.",
        figure: {
          src: "assets/Animated 3×3 CFD Flow Field.gif",
          alt: "Animated velocity field showing the powder-laden stream being switched from the straight channel into the branch",
          caption: "velocity field · the stream switching into the branch"
        },
        bullets: [
          "3D CFD of the internal gas flow coupled with Lagrangian particle dynamics",
          "Turbulence and particle–fluid coupling modelled across the operating envelope",
          "Design of experiments covering every factor expected to affect delivery",
          "Validation against measurements from the physical setup"
        ],
        // Two or three hard numbers carry more weight than any sentence here.
        // e.g. { value: "±4%", label: "against measured mass flow" }
        stats: [],
        tags: ["ANSYS Fluent", "Particle–fluid coupling", "Turbulence", "DoE", "Experimental validation"]
      },

      {
        meta: "Group project with IFP Energies nouvelles · Multiphase Master",
        title: "Pneumatic transport of plastic waste and biomass",
        summary: "Plastic waste and biomass are conveyed pneumatically to downstream processing, and the pressure loss along the line decides whether it works. We built a zero dimensional two-fluid model that estimates pressure loss and solid volume fraction quickly, and validated it against the conveying experiments of Rautiainen et al.",
        figure: {
          src: "assets/pneumatic-pressure-loss.jpg",
          alt: "Predicted and measured pressure loss against fluid velocity for solid mass fluxes",
          caption: "pressure loss · model vs experiment · mass fluxes"
        },
        bullets: [
          "Two-fluid framework with fluid and solid momentum balances, and wall friction through fitted parameters",
          "Three root finders compared — SciPy fsolve, bisection and Newton–Raphson: Newton–Raphson converged fastest, bisection was the most stable",
          "Six drag closures implemented: Richardson–Zaki, Ishii–Zuber, Ergun, Buyevich, and the non-spherical Markauskas and Yang/Ergun–Wen–Yu correlations",
          "A hydrostatic term added to the momentum balance removed a systematic under prediction of the pressure gradient",
          "The model reproduces the trends and the sensitivity to process variables, but under-predicts the absolute pressure loss at high flow rates"
        ],
        stats: [
          { value: "3.5–13 m/s", label: "fluid velocity range validated" },
          { value: "5.1–80.7", label: "solid mass flux, kg/m²/s, across seven loadings" },
          { value: "6", label: "drag closures compared against the same data" }
        ],
        tags: ["Python", "Two-fluid model", "Gas–solid flow", "Drag closures"]
      },

      {
        meta: "Computational Thermo-Fluid Dynamics · Feb 2026",
        title: "Verification and validation of a convection solver",
        summary: "Natural convection in a differentially heated square cavity is the classical benchmark for buoyancy driven flow. Wrote the solver in the stream function–vorticity formulation under the Boussinesq approximation, then put it through a full verification and validation study.",
        figure: {
          src: "assets/convection-velocity.jpg",
          alt: "Velocity magnitude and streamlines in the differentially heated cavity",
          caption: "velocity magnitude and streamlines · Ra = 10⁴"
        },
        bullets: [
          "Second order finite differences on a structured Cartesian grid, driven to steady state by a pseudo transient scheme with relaxation",
          "Grid refinement; observed order of accuracy recovered by Richardson extrapolation",
          "Verified independently of benchmark data by a closed energy balance and by the symmetry of the velocity field",
          "Validated against de Vahl Davis on Nusselt number, stream function and velocity extrema at Ra = 10³, 10⁴ and 10⁵"
        ],
        stats: [
          { value: "2.00%", label: "largest error against de Vahl Davis; most quantities under 1%" },
          { value: "2.02", label: "observed order of accuracy, against 2 by construction" },
          { value: "10⁻⁷", label: "symmetry error and convergence tolerance" }
        ],
        tags: ["Finite difference", "Stream function–vorticity", "Boussinesq", "Verification & validation"]
      },

      {
        meta: "Bachelor's thesis · NED University of Engineering and Technology · 2023",
        title: "Machine Learning to steer a particle streak velocimetry solver",
        summary: "In Particle Streak Velocimetry, a particle's trajectory is recovered from a single long-exposure frame. Eight bounded least-squares fits are performed for each streak, and the best fit is selected. A classifier was investigated to predict the best fitting condition, reducing the number of fits from eight to one while velocity estimation was kept based on the physical model.",
        figure: [
          {
            src: "assets/streak-images.jpg",
            alt: "Short-exposure particle images beside long-exposure streaks in flow past a capped cylinder",
            caption: "real streaks · flow past a capped cylinder, Re = 1280 · short exposure (left), long exposure (right)"
          },
          {
            src: "assets/streak.png",
            alt: "A single synthetic streak from Hill's spherical vortex, centred in a 512 by 512 pixel frame",
            caption: "synthetic training streak · 512 × 512 px"
          }
        ],
        bullets: [
          "Built the full pipeline: a MATLAB generator rendering synthetic streaks from Hill's spherical vortex and accelerated flow with known trajectories, auto labelled by their best fitting condition",
          "Designed so the physics stays in the loop — the network only selects which fit to run, so every velocity is still recovered from the streak intensity model and remains interpretable",
          "Extended the reference implementation: each streak centred in a 512 × 512 frame, the full fit record stored per streak, and the three relative velocity errors carried through for validation",
          "Cast condition selection as image classification over a VGG16 base, with the dataset, labelling and evaluation path built from scratch",
          "Classification accuracy is not yet validated: the label mapping and class balance need correcting first, both identified in code review"
        ],
        stats: [
          { value: "8 → 1", label: "nonlinear fits per streak, the speedup the method targets" },
          { value: "23", label: "parameters recovered per streak by the bounded fit" },
          { value: "1,000", label: "single-streak frames the generator exports, each with a known trajectory" }
        ],
        tags: ["MATLAB", "Python", "Keras", "Machine learning", "Flow measurement"]
      },

      {
        meta: "Course project · Multiphase Flow in Engineering Systems, TUM · Winter 2025 · team of 6",
        title: "Multiphase flow and transport in a rotating gear pump",
        summary: "A gear pump running on aerated oil: 95% oil with 5% entrained air, gears turning at 125 rad/s. We simulated it transiently in ANSYS Fluent with a dynamic mesh, to see how the air redistributes as the pump primes and whether the gears seal well enough to displace the mixture. I ran the pre-processing — geometry, fluid domain, mesh and the dynamic mesh setup that the whole transient depends on.",
        figure: [
          {
            src: "assets/gear-pump-velocity.gif",
            alt: "Velocity magnitude in the gear pump at four simulated times, 0.5 to 1.96 seconds, on one colour scale",
            caption: "velocity magnitude · four solved times, 0.5 → 1.96 s · one scale"
          },
          {
            src: "assets/gear-pump-velocity-196s.jpg",
            alt: "Velocity magnitude at 1.96 seconds, rescaled so the structure in the gear cavities is visible",
            caption: "the same field at 1.96 s, rescaled to 0–14.5 m/s"
          }
        ],
        bullets: [
          "Turned structural CAD into a watertight fluid domain: Boolean subtraction of the gear solids from the housing, non-functional features removed, sharp angles repaired, model faults down to zero",
          "Split it into three cell zones — housing and one per gear — because the dynamic mesh needs separate zones to carry independent angular velocities",
          "Swept triangular mesh for 2.5D remeshing, with the remeshing length scales and skewness limits set so the solver survives the gears closing on each other",
          "Mixture model with slip velocity, standard k-epsilon with enhanced wall treatment, PISO with PRESTO! for the pressure, domain patched with oil so the pump starts primed",
          "Found and reported the limit honestly: a student-licence cell cap forced a 4 mm global mesh against the 0.5–1 mm the geometry needs, leaving two cells across the 3.4 mm tip clearance"
        ],
        stats: [
          { value: "125 rad/s", label: "gear speed, with 5% air by volume at the inlet" },
          { value: "3.4 mm", label: "tip clearance the mesh had to resolve; only two cells fitted" },
          { value: "1.0 s", label: "last time the solution stays physical; it diverges after" }
        ],
        tags: ["ANSYS Fluent", "Mixture model", "Dynamic mesh", "2.5D remeshing", "k-epsilon", "Pre-processing"]
      }

    ]
  },

  /* ---------------------------------------------------------------------
     6. EXPERIENCE AND EDUCATION — one list, newest first.
        "kind" is the small label: write "Work" or "Education".
     --------------------------------------------------------------------- */
 /* // experience: {
    label: "Experience",
    heading: "Where I've worked and studied",
    items: [
      {
        period: "2026",
        kind: "Work",
        title: "Master's thesis student, Fraunhofer ILT",
        org: "Aachen, Germany",
        bullets: [
          "Optimisation and characterisation of a high-speed fluidic device for powder delivery",
          "3D CFD coupled with particle dynamics; turbulence and particle–fluid coupling modelling",
          "Design of experiments across all expected impact factors, validated against a physical setup"
        ]
      },
      {
        period: "2024 – 2026",
        kind: "Work",
        title: "Placement student, IFP Energies nouvelles (IFPEN)",
        org: "Lyon, France",
        bullets: [
          "Numerical simulation of gas–solid flow in pneumatic conveying systems for residual particles",
          "Euler–Euler two-fluid approach; analysis of particle–gas and wall interactions and transport behaviour",
          "Built the solver in Python and validated it against experimental and published data"
        ]
      },
      {
        period: "2024 – 2026",
        kind: "Education",
        title: "MSc Computational Multiphase Flow Systems",
        org: "TUM (Germany) · Politecnico di Torino (Italy) · IMT Mines Saint-Étienne (France)",
        bullets: [
          "Erasmus Mundus joint master's, 120 ECTS, specialising in mathematical modelling, thermo-fluid sciences and multiphase transport",
          "Coursework: turbulence, fluid and thermodynamics, gas–solid and liquid–liquid systems, numerical methods, probability and uncertainty, multiscale modelling, nonlinear systems"
        ]
      },
      {
        period: "2023 – 2024",
        kind: "Work",
        title: "Junior Mechanical Engineer, Lucky–Yunus Energy",
        org: "Karachi, Pakistan",
        bullets: [
          "Worked on a 100 MW wind power plant with Nordex and Siemens Gamesa turbines",
          "Researched turbine blade aerofoils and vortex generators for maintenance planning",
          "Calculated exhaust back pressure and thermal losses of gas engine generators for exhaust piping design in a thermal coupling study"
        ]
      },
      {
        period: "2019 – 2023",
        kind: "Education",
        title: "BE Mechanical Engineering, NED University of Engineering and Technology",
        org: "Karachi, Pakistan",
        bullets: [
          "Thesis: machine-learning-enhanced particle streak velocimetry for flow and structural design",
          "Highlighted courses: fluid and solid mechanics, materials science, manufacturing processes, dynamics"
        ]
      }
    ]
  }, */

  /* ---------------------------------------------------------------------
     7. METHODS AND TOOLS — grouped. Add or remove whole groups freely.
     --------------------------------------------------------------------- */
  methods: {
    label: "Methods",
    heading: "What I work with",
    groups: [
      {
        title: "Numerical methods",
        items: ["Finite volume method", "Direct numerical simulation", "Dynamic mesh and rigid body motion", "Grid independence studies"]
      },
      {
        title: "Physics",
        items: ["Gas solid flow", "Liquid liquid and interfacial flow", "Particle fluid coupling", "Turbulence modelling", "Multiscale modelling"]
      },
      {
        title: "Programming",
        items: ["Python", "MATLAB", "C++", "LaTeX"]
      },
      {
        title: "Simulation and experiment",
        items: ["ANSYS Fluent", "OpenFOAM", "CAD", "Design of experiments", "Experimental validation"]
      }
    ]
  },

  /* ---------------------------------------------------------------------
     8. SEMINARS — set show to false to hide this whole section.
     --------------------------------------------------------------------- */
  talks: {
    show: true,
    label: "Seminars",
    heading: "Talks attended",
    items: [
      {
        title: "CFD analysis of multiphase flows in porous media for hydrogen production",
        speaker: "Giuseppe Sassone, Fondazione Bruno Kessler, Trento",
        venue: "Department of Applied Science and Technology, Turin",
        note: "CFD modelling of multiphase flow in porous media for PEM and AEM electrolysers in OpenFOAM: grid independence, experimental validation, and how porous media properties drive electrolyser efficiency."
      },
      {
        title: "REP atomisation and nuclear fuel particle synthesis",
        speaker: "Bertrand Stepnik, R&D Director, Cerca Framatome",
        venue: "Mines Saint-Étienne",
        note: "Industrial R&D on the REP atomisation process for UMo particle synthesis for research reactors, and the role of academia–industry collaboration in advanced materials processing."
      }
    ]
  },

  /* ---------------------------------------------------------------------
     9. INSTITUTION LOGOS — the strip near the bottom of the page.

        Upload each logo into assets/ and name it below. A transparent PNG
        or an SVG looks best. Until you upload one, the institution's name
        shows as text instead, so nothing ever looks broken.

        Set show: false to hide the whole strip.
     --------------------------------------------------------------------- */
  logos: {
    show: true,
    label: "Institutions",
    heading: "Where I have studied and worked",
    items: [
      { name: "Technical University of Munich",  src: "assets/TUM exact logo.jpeg",        href: "https://www.tum.de/" },
      { name: "Politecnico di Torino",           src: "assets/polito.jpeg",     href: "https://www.polito.it/" },
      { name: "IMT Mines Saint-Étienne",         src: "assets/emse.jpeg",      href: "https://www.mines-stetienne.fr/" },
      { name: "NED University of Engineering and Technology", src: "assets/NED logo.jfif", href: "https://www.neduet.edu.pk/" },
      { name: "Fraunhofer ILT",                  src: "assets/Fraunhofer.jpeg", href: "https://www.ilt.fraunhofer.de/" },
      { name: "IFP Energies nouvelles",          src: "assets/logo_ifpen.jpg",      href: "https://www.ifpenergiesnouvelles.com/" },
      { name: "Erasmus Mundus",                  src: "assets/multiphase masters.jpeg",    href: "" },
      { name: "Lucky–Yunus Energy",              src: "assets/logo-lucky-yunus.png",       href: "" }
    ]
  },

  /* ---------------------------------------------------------------------
     10. CONTACT
        copy: true  adds a small "copy" button next to the value.
        href: ""    makes it plain text instead of a link.
     --------------------------------------------------------------------- */
  contact: {
    label: "Contact",
    heading: "Get in touch about flows",
    intro: "I'm glad to hear about research positions, simulation work, or any of the projects above.",
    links: [
      { label: "Email",    value: "wajihuddin23@gmail.com",   href: "mailto:wajihuddin23@gmail.com", copy: true },
      { label: "Academic", value: "mwajih.uddin@tum.de",      href: "mailto:mwajih.uddin@tum.de",    copy: true },
    ],
    
  },

  /* 11. FOOTER */
  footer: {
    text: "© 2026 Muhammad Wajih Uddin"
  }

};

window.CONTENT = CONTENT;
