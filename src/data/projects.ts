// src/data/projects.ts

export interface Project {
  id: string;      // The URL part (e.g., "opioid-dynamics")
  title: string;   // The title on the card
  subtitle: string; // A short description for the detail page
  heroImage: string; // The main big image/video on the detail page
  cardImage: string; // The smaller image for the grid tile
  question: string; // The scientific question
  methods: string[]; // Core experimental and analytical methods
  contribution: string; // The author's role
  impact: string; // Current outcome or deliverable
  description: string; // The full text for the detail page
  tags: string[];    // Skills used
}

export const projects: Project[] = [
  {
    id: "striatal-opioid-dynamics",
    title: "in vivo μ-Opioid Dynamics",
    subtitle: "Investigating receptor influences on opioid-driven behaviors.",
    // PLACEHOLDER: Replace with your actual video file name later, e.g., "/videos/calcium-imaging.mp4"
    heroImage: "/images/2p_sample.mp4", 
    cardImage: "/images/2p.jpg",
    question: "How do striatal μ-opioid receptors shape cell-type-specific circuit dynamics during opioid exposure and behavior?",
    methods: ["Awake-mouse two-photon imaging", "Viral genetics and GRIN lens implantation", "Behavioral alignment", "Python and MATLAB analysis"],
    contribution: "I designed and executed the longitudinal experiments, established the optical workflow, and built the end-to-end analysis pipeline for large-scale calcium imaging data.",
    impact: "This work supports a first-author manuscript in preparation on opioid-driven striatal dynamics and behavior.",
    tags: ["Two-Photon Imaging", "Awake Mouse Behavior", "Viral Genetics", "Python", "MATLAB"],
    description: `
      <p>This project investigates the neural substrates of opioid-driven behavior by resolving how genetically defined striatal populations respond across repeated opioid exposure. Longitudinal optical access enables the same circuit to be studied across pharmacological and behavioral states.</p>
      <p>The computational workflow links cellular activity to behavior through signal extraction, event detection, cell classification, behavioral tracking, statistical modeling, and population-level analysis.</p>
    `,
  },
  {
    id: "antipsychotic-drug-effects",
    title: "Antipsychotic Drug Effects",
    subtitle: "A comprehensive analysis of drug mechanisms in neural circuits.",
    heroImage: "/images/fiber_photometry_hero.jpg",
    cardImage: "/images/antipsychotic.jpg",
    question: "How do established and novel antipsychotic compounds alter striatal dopamine and acetylcholine signaling during behavior?",
    methods: ["Multiplexed fiber photometry", "Freely moving mouse behavior", "In vivo pharmacology", "MATLAB and Python analysis"],
    contribution: "I lead this industry-sponsored project, including study design, behavioral and photometry experiments, quantitative analysis, and communication with academic and pharmaceutical collaborators.",
    impact: "The study has generated a first-author manuscript in preparation on cholinergic antipsychotics and striatal dopaminergic dynamics.",
    tags: ["Neuropharmacology", "Fiber Photometry", "DA/ACh Signaling", "Mouse Behavior", "MATLAB"],
    description: `
      <p>This project evaluates how antipsychotic mechanisms emerge at the intersection of neuromodulator signaling and behavior. Multiplexed fiber photometry captures dopamine and acetylcholine dynamics in freely moving mice while pharmacological and behavioral manipulations probe circuit function.</p>
      <p>The work combines experimental planning, longitudinal data collection, quality control, time-series analysis, and concise reporting for collaborators with different scientific and operational perspectives.</p>
    <p style="margin-top: 2rem;">
        <a href="https://github.com/dossiewu/photometry_analysis" target="_blank" rel="noopener noreferrer" class="github-btn">
          View Analysis Code on GitHub &rarr;
        </a>
      </p>
      `,
  },
{
    id: "thermosensory-circuits",
    title: "Neural Circuits of Thermosensory Behavior",
    subtitle: "Mapping the neural substrates underlying temperature-driven reproductive behaviors in Drosophila.",
    heroImage: "/images/fly_hero.jpg",
    cardImage: "/images/fly.jpg",
    question: "How does temperature information reshape the neural circuits that govern reproductive behavior in Drosophila?",
    methods: ["In vivo two-photon imaging", "Behavioral assays", "Immunohistochemistry", "Custom device prototyping"],
    contribution: "I designed behavioral assays, conducted imaging experiments, mapped neural connectivity, and prototyped a custom testing device using CAD and laser cutting.",
    impact: "The project established an experimental framework for connecting thermosensory activity with behavioral choice.",
    tags: ["in vivo Calcium Imaging", "Drosophila", "Behavioral Analysis"],
    description: `
      <p>As a Master's student in the <strong>Gallio Lab</strong> at Northwestern, I explored how environmental cues, specifically temperature, influence complex reproductive behaviors. Using <em>Drosophila melanogaster</em> as a model system, I investigated the neural circuits that integrate thermal information to modulate decision-making.</p>
      
      <p>I employed <strong>immunohistochemistry</strong> to map neural connectivity and <strong><em>in vivo</em> 2-photon calcium imaging</strong> to visualize neuronal dynamics in response to temperature changes. This research contributed to a deeper understanding of how sensory processing guides fundamental survival behaviors.</p>
    `,
  },
    {
    id: "cancer-immunotherapy",
    title: "Microparticle-Based Cancer Immunotherapy",
    subtitle: "Engineering polymeric delivery systems to enhance immune responses against solid tumors.",
    heroImage: "/images/microparticle_hero.jpg",
    cardImage: "/images/microparticle.jpg",
    question: "Can polymeric microparticles improve local delivery of immunostimulatory agents in solid-tumor models?",
    methods: ["In vivo tumor models", "High-dimensional flow cytometry", "HPLC", "Drug-delivery characterization"],
    contribution: "I conducted efficacy studies, monitored pharmacodynamic and therapeutic outcomes, and profiled immune-cell responses to validate targets and mechanisms.",
    impact: "The work contributed to translational drug-delivery research and a peer-reviewed review of CRISPR delivery strategies.",
    tags: ["Immunotherapy", "Bioengineering", "Flow Cytometry"],
    description: `
      <p>During my time as a Visiting Student at the <strong>Langer Lab (MIT)</strong>, I investigated novel drug delivery systems for cancer immunotherapy. The project focused on developing and characterizing polymeric microparticles designed to deliver immunostimulatory agents directly to the tumor microenvironment.</p>
      
      <p>My work involved validating these systems in <em>in vivo</em> mouse models, including tumor implantation and monitoring. I utilized <strong>flow cytometry</strong> to profile immune cell populations within the tumor, assessing the efficacy of the microparticle-based treatment in activating the host immune system.</p>
    `,
  },
  // Add more projects here by copying the block above!
];
