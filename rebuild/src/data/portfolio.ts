export interface Entry {
  title: string;
  detail: string;
  summary: string;
  href?: string;
  linkLabel?: string;
  authors?: string;
}

export const links = {
  github: 'https://github.com/parkerro-dev',
  linkedin: 'https://www.linkedin.com/in/parkerro/',
};

export const publications: Entry[] = [
  {
    title: 'Predictive Modeling of Liquid Density and Surface Tension for Sustainable Aviation Fuels Using Nuclear Magnetic Resonance Atom Types',
    detail: 'Energy & Fuels · 2025 · First author',
    authors: 'Robert P. Parker, Mark Kelly, Tiarnán Watson-Murphy, Mohammad Reza Ghaani and Stephen Dooley',
    summary: 'Models that estimate liquid density and surface tension from molecular composition measured by nuclear magnetic resonance.',
    href: 'https://doi.org/10.1021/acs.energyfuels.4c05601',
  },
  {
    title: 'Life Cycle CO₂e Intensity of Power-to-Liquid Sustainable Aviation Fuel Scenarios and Specific Use Cases',
    detail: 'Advances in Applied Energy · 2025',
    authors: 'Aron Bell, Liam Anthony Mannion, Mark Kelly, Robert Parker, Mohammad Reza Ghaani and Stephen Dooley',
    summary: 'A life-cycle comparison of the greenhouse gas intensity of synthetic fuel production scenarios.',
    href: 'https://doi.org/10.1016/j.adapen.2025.100248',
  },
  {
    title: 'Blend Prediction Model for Vapor Pressure of Jet Fuel Range Hydrocarbons',
    detail: 'Sustainability · 2025',
    authors: 'Randall C. Boehm, Robert Parker, Zhibin Yang, Stephen Dooley and Joshua S. Heyne',
    summary: 'A model for predicting vapour pressure and vapour-phase composition in mixtures of hydrocarbons.',
    href: 'https://doi.org/10.3390/su17219612',
  },
];
export const awards: Entry[] = [];

export const experiments: Entry[] = [
  {
    title: 'Local LLM reasoning benchmark',
    detail: 'In progress · Model evaluation',
    summary: 'Can a larger local model improve a smaller model’s reasoning by selecting and reviewing its answers? An eight-question pilot compared accuracy and runtime as a first step.',
    href: '/lab/local-llm-benchmark/',
    linkLabel: 'Read the pilot results',
  },
  {
    title: 'Webcam gaze control',
    detail: 'Prototype · Computer vision',
    summary: 'A camera-only macOS prototype that uses face landmarks and a short calibration to let users select text fields with their gaze. Frames and calibration stay on the device.',
  },
];

export const projects: Entry[] = [
  {
    title: 'Events Clinic v2',
    detail: 'Local rebuild · Web engineering',
    summary: 'A local rebuild of the Events Clinic website in Next.js and TypeScript. It carries forward the existing page paths and adds browser-side enquiry form validation for the preview.',
  },
];

export const journal: Entry[] = [
  {
    title: 'A small experiment in spatial frequency',
    detail: 'Interactive note',
    summary: 'Explore how the spacing of peaks changes when you vary the frequency of a two-dimensional signal.',
    href: '/journal/spatial-frequency/',
    linkLabel: 'Read the note',
  },
];
