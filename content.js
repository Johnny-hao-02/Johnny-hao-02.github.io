// Edit this file to update the entire website. Keep the quotation marks and commas.
window.SITE = {
  name: "Jiahao Yang",
  chineseName: "杨家豪",
  subtitle: "Doctoral Student in Geophysics",
  institution: "Southern University of Science and Technology (SUSTech)",
  location: "Shenzhen, China",
  email: "12631190@mail.sustech.edu.cn",
  // Replace with your photo path, e.g. "assets/profile.jpg".
  profileImage: "",
  // Paste your real profile URLs here. Empty links are hidden.
  links: {
    "Google Scholar": "",
    "GitHub": "",
    "LinkedIn": "",
    "ORCID": ""
  },
  // Upload a public CV to files/CV.pdf, then enter "files/CV.pdf" below.
  cvPDF: "",
  updated: "2026-12-23",

  about: [
    "Welcome! I am Jiahao Yang (杨家豪), a doctoral student in Geophysics at the Southern University of Science and Technology (SUSTech). My research focuses on earthquake source physics and the dynamics of fault systems.",
    "Prior to joining SUSTech, I received my M.S. in Data Science from Johns Hopkins University, Whiting School of Engineering, and my bachelor's degree from Nankai University.",
    "My background in statistics, machine learning, and numerical modeling motivates me to explore the relationship between physical mechanisms and statistical patterns in earthquake systems."
  ],
  researchIntro: "I am interested in understanding how earthquake dynamics give rise to macroscopic statistical laws, and in developing physics-informed and data-driven approaches to study these systems.",
  interests: [
    "Earthquake source physics and fault dynamics",
    "Burridge–Knopoff (BK) spring–block models and frictional instability",
    "Statistical seismology, earthquake magnitude distributions, and the Gutenberg–Richter b-value",
    "Numerical modeling and scientific machine learning in geophysics"
  ],
  // Add real papers only after checking their publication status and details.
  // Example: {authors:"J. Yang, A. Author", title:"Your paper title", venue:"Journal, 2027", doi:"https://doi.org/...", paper:"files/paper.pdf", code:"https://github.com/..."}
  publications: [],
  publicationEmpty: "Publications will be added here when available.",

  projects: [
    {
      title: "Earthquake Source Physics with Burridge–Knopoff Models",
      status: "Ongoing doctoral research",
      description: "Numerical investigation of one- and two-dimensional spring–block systems, with an emphasis on frictional instability, event-size distributions, and the physical interpretation of the b-value."
    },
    {
      title: "Surface-Wave Tomography and Shear-Wave Velocity Inversion",
      status: "Computational geophysics coursework",
      description: "Rayleigh-wave tomography, regularized inversion, resolution assessment, and MCMC-based inference of shear-wave velocity structure."
    },
    {
      title: "Longitudinal Biomarker Modeling for Alzheimer's Disease",
      status: "Master's capstone project",
      description: "Statistical modeling of longitudinal biomarker measurements using linear mixed-effects models, lag-window analysis, feature selection, and survival analysis."
    }
  ],
  // These are proposed research-note topics, not claimed publications.
  notes: [
    {
      title: "From Spring–Block Dynamics to Earthquake Statistics",
      label: "Research topic",
      summary: "How can interactions and frictional instability in a BK model generate an earthquake event-size distribution?",
      paragraphs: [
        "A spring–block model represents a fault as coupled blocks that are driven slowly and resist motion through friction. By detecting slip events and measuring their sizes, we can construct a synthetic event catalog.",
        "A key question is how the statistical distribution of these events changes when friction, coupling, system size, and event definitions are varied. Comparing results across parameter settings can help distinguish robust patterns from model-dependent behavior."
      ]
    },
    {
      title: "Numerical Discretization and the Gutenberg–Richter b-value",
      label: "Research topic",
      summary: "Can numerical resolution and integration choices influence inferred event statistics?",
      paragraphs: [
        "A numerical model produces a catalog through both its physical equations and its numerical implementation. Time-step sensitivity, spatial resolution, and event segmentation may affect the catalog from which a b-value is estimated.",
        "An appropriate comparison therefore requires convergence tests, a consistent event-size definition, and uncertainty estimates for the fitted statistical parameters."
      ]
    },
    {
      title: "Connecting Source Physics and Scientific Machine Learning",
      label: "Research topic",
      summary: "Possible ways to combine physical simulations with data-driven analysis.",
      paragraphs: [
        "Simulated catalogs can provide controlled experiments for studying the relationship between model parameters and observable event statistics.",
        "Machine learning can support parameter exploration and surrogate modeling, while physical constraints and out-of-sample tests remain important for interpreting results."
      ]
    }
  ],

  education: [
    {school:"Southern University of Science and Technology", degree:"Doctoral Studies in Geophysics (Seismology)", dates:"2026 – Present", place:"Shenzhen, China"},
    {school:"Johns Hopkins University", degree:"M.S. in Data Science", dates:"2024 – 2025", place:"Baltimore, United States"},
    {school:"Nankai University", degree:"Bachelor's degree", dates:"2020 – 2024", place:"Tianjin, China"}
  ],
  experience: [
    {title:"AI Agent Product Intern · Fumu Consulting", dates:"2024", description:"Customer research, LLM integration, prompt design, and iterative evaluation of AI agent workflows."}
  ],
  skills: [
    "Python, R, SQL, MATLAB, Linux/WSL",
    "Numerical simulation, statistical inference, Bayesian methods, and Monte Carlo methods",
    "Machine learning, LLM integration, and prompt engineering"
  ],
  more: [
    {title:"Interdisciplinary interests", text:"I am interested in the connections between complex systems, statistical physics, data science, and artificial intelligence."},
    {title:"Computational work", text:"I use numerical experiments and statistical analysis to investigate geophysical problems, with a particular interest in reproducible scientific computing."}
  ],
  moreClosing: "I welcome discussions about earthquake source physics, numerical modeling, and scientific machine learning."
};
