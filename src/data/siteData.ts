import investmentCasting from '@/assets/products1.png';
import forgedProducts from '@/assets/products2.png';
import aerostructures from '@/assets/products3.jpg';
import fasteners from '@/assets/fasteners.jpg';
import specialtyMaterials from '@/assets/specialty-materials.jpg';

export interface Product {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: 'investment-cast',
    title: 'Investment Cast Products',
    shortDescription: 'High-quality, complex investment castings.',
    description: 'We manufacture complex structural investment castings and airfoil castings for aerospace and industrial gas turbine markets. Our products meet the most demanding specifications.',
    image: investmentCasting,
    features: [
      'Structural investment castings',
      'Airfoil castings for aerospace',
      'Industrial gas turbine components',
      'Precision tolerances',
    ],
  },
  {
    id: 'forged-products',
    title: 'Forged Products',
    shortDescription: 'Complex forgings and high-performance alloys.',
    description: 'Our forging operations produce complex forgings and high-performance alloys for critical applications in aerospace, power generation, and oil & gas industries.',
    image: forgedProducts,
    features: [
      'Titanium and nickel-based superalloys',
      'Seamless pipe and fittings',
      'Power generation components',
      'Oil & gas applications',
    ],
  },
  {
    id: 'aerostructures',
    title: 'Aerostructures',
    shortDescription: 'Precision aerospace structural components.',
    description: 'We produce commercial and military airframe aerostructures with precision engineering and superior quality for the global aerospace industry.',
    image: aerostructures,
    features: [
      'Commercial aircraft structures',
      'Military aircraft components',
      'Wing and fuselage parts',
      'Landing gear components',
    ],
  },
  {
    id: 'fasteners',
    title: 'Fasteners',
    shortDescription: 'Highly engineered, critical fasteners.',
    description: 'Our fastener products division manufactures highly engineered, critical fasteners for aerospace applications requiring the highest reliability.',
    image: fasteners,
    features: [
      'Aerospace-grade fasteners',
      'High-strength bolts and nuts',
      'Custom engineered solutions',
      'Full certification and traceability',
    ],
  },
  {
    id: 'specialty-materials',
    title: 'Specialty Materials',
    shortDescription: 'Advanced alloys and specialty materials.',
    description: 'We produce titanium and superalloys for the casting and forging industries, serving the most demanding applications worldwide.',
    image: specialtyMaterials,
    features: [
      'Titanium alloys',
      'Nickel-based superalloys',
      'Cobalt-based alloys',
      'Custom material formulations',
    ],
  },
];

export interface Job {
  id: string;
  title: string;
  location: string;
  department: string;
  type: string;
  description: string;
}

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Manufacturing Engineer',
    location: 'Portland, OR',
    department: 'Engineering',
    type: 'Full-time',
    description: 'Design and optimize manufacturing processes for aerospace components.',
  },
  {
    id: '2',
    title: 'Quality Assurance Specialist',
    location: 'Cleveland, OH',
    department: 'Quality',
    type: 'Full-time',
    description: 'Ensure product quality meets aerospace industry standards.',
  },
  {
    id: '3',
    title: 'CNC Machine Operator',
    location: 'Los Angeles, CA',
    department: 'Operations',
    type: 'Full-time',
    description: 'Operate precision CNC machinery for component manufacturing.',
  },
  {
    id: '4',
    title: 'Materials Scientist',
    location: 'Portland, OR',
    department: 'R&D',
    type: 'Full-time',
    description: 'Research and develop new alloys and materials for aerospace applications.',
  },
  {
    id: '5',
    title: 'Supply Chain Manager',
    location: 'Remote',
    department: 'Operations',
    type: 'Full-time',
    description: 'Manage global supply chain operations and vendor relationships.',
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: 'What industries does PCC serve?',
    answer: 'PCC serves the aerospace, power generation, oil & gas, and industrial gas turbine markets with precision metal components and products.',
  },
  {
    question: 'Where are PCC facilities located?',
    answer: 'We have over 160 manufacturing facilities worldwide, with major operations in North America, Europe, and Asia.',
  },
  {
    question: 'What certifications does PCC hold?',
    answer: 'Our facilities hold numerous certifications including AS9100, ISO 9001, NADCAP, and various customer-specific approvals.',
  },
  {
    question: 'How can I become a supplier to PCC?',
    answer: 'Interested suppliers can contact our procurement team through the Contact page with details about your capabilities and products.',
  },
  {
    question: 'Does PCC offer internship programs?',
    answer: 'Yes, we offer internship and co-op programs for engineering and business students at various locations.',
  },
  {
    question: 'What is PCC\'s commitment to sustainability?',
    answer: 'We are committed to sustainable manufacturing practices, including energy efficiency, waste reduction, and responsible sourcing.',
  },
];

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
}

export const newsItems: NewsItem[] = [
  {
    id: '1',
    title: 'PCC Announces New Manufacturing Facility in Europe',
    date: 'December 10, 2024',
    excerpt: 'Precision Castparts Corp. announces plans to expand European manufacturing capabilities with a new state-of-the-art facility.',
  },
  {
    id: '2',
    title: 'Q3 2024 Financial Results',
    date: 'November 15, 2024',
    excerpt: 'PCC reports strong quarterly results driven by aerospace demand and operational improvements.',
  },
  {
    id: '3',
    title: 'Sustainability Report 2024',
    date: 'October 20, 2024',
    excerpt: 'Our annual sustainability report highlights progress in environmental stewardship and community engagement.',
  },
];
