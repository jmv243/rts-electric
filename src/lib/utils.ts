export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export const BUSINESS_INFO = {
  name: "RTS Electric",
  owner: "Rick T. Sacco",
  tagline: "Where Service Has A Meaning",
  phone: "508-743-8400",
  phoneFormatted: "(508) 743-8400",
  email: "service@rtselectric.com",
  address: {
    street: "654 Lunns Way",
    city: "Plymouth",
    state: "MA",
    zip: "02360",
    full: "654 Lunns Way, Plymouth, MA 02360"
  },
  established: 2007,
  specialization: "Residential and Commercial Electrical Wiring"
};

export const SERVICES = [
  {
    id: "smoke-co",
    title: "Smoke & CO Detectors",
    description: "Smoke detector and CO upgrades and code compliances to keep your family safe.",
    icon: "Bell"
  },
  {
    id: "hvac",
    title: "HVAC Electrical",
    description: "Complete electrical work for heating and air conditioning systems.",
    icon: "Thermometer"
  },
  {
    id: "recessed-lighting",
    title: "Recessed Lighting",
    description: "Custom recessed lighting and controls for beautiful interior illumination.",
    icon: "Lightbulb"
  },
  {
    id: "service-upgrades",
    title: "Service Upgrades",
    description: "New service installations and upgrades for homes and businesses.",
    icon: "Zap"
  },
  {
    id: "subpanels",
    title: "Subpanels",
    description: "Additional electrical distribution panels for expanded power needs.",
    icon: "LayoutGrid"
  },
  {
    id: "generators",
    title: "Generators",
    description: "Generator transfer panels and whole house generators for backup power.",
    icon: "Power"
  },
  {
    id: "new-construction",
    title: "New Construction",
    description: "Complete custom electrical work for newly built properties.",
    icon: "Home"
  },
  {
    id: "remodeling",
    title: "Remodeling",
    description: "Electrical updates for home, kitchen, and bath renovation projects.",
    icon: "Hammer"
  },
  {
    id: "landscape-lighting",
    title: "Landscape Lighting",
    description: "Outdoor landscape lighting and control systems.",
    icon: "TreePine"
  },
  {
    id: "pools-spas",
    title: "Pools & Spas",
    description: "Specialized wiring for hot tubs, pools, and spas.",
    icon: "Waves"
  },
  {
    id: "home-office",
    title: "Home Offices",
    description: "Complete electrical setup for dedicated home work spaces.",
    icon: "Monitor"
  },
  {
    id: "data-lines",
    title: "Data & Phone Lines",
    description: "Telephone, cable, and data line installation throughout your property.",
    icon: "Cable"
  }
];

export const PARTNERS = [
  {
    name: "JVM Carpentry",
    contact: "Jim Malerba",
    phone: "781-789-8704"
  },
  {
    name: "CustomCare",
    contact: "Mark Eldridge",
    phone: null
  },
  {
    name: "Hamilton & Finch",
    contact: "John Boyd",
    phone: "781-925-0330"
  },
  {
    name: "RIPCO Construction",
    contact: "Scott Ripatrazone",
    phone: null
  }
];
