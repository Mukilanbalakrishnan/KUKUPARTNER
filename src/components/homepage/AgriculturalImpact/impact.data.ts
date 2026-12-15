export interface ImpactCardItem {
  id: 'sustainable' | 'empowerment' | 'soil' | 'environment';
  title: string;
  description: string;
  position: 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom';
}

export interface ImpactStatisticItem {
  id: 'farmers' | 'acres' | 'projects' | 'satisfaction';
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
}

export const IMPACT_CARDS: ImpactCardItem[] = [
  {
    id: 'sustainable',
    title: 'Sustainable Farming',
    description: 'Promoting eco-friendly and resource-efficient farming practices.',
    position: 'left-top',
  },
  {
    id: 'empowerment',
    title: 'Farmer Empowerment',
    description: 'Training, guidance, and market support for better livelihoods.',
    position: 'left-bottom',
  },
  {
    id: 'soil',
    title: 'Soil & Crop Health',
    description: 'Enhancing soil fertility and crop productivity with expert support.',
    position: 'right-top',
  },
  {
    id: 'environment',
    title: 'Environmental Care',
    description: 'Preserving natural resources for a greener and healthier future.',
    position: 'right-bottom',
  },
];

export const IMPACT_STATISTICS: ImpactStatisticItem[] = [
  {
    id: 'farmers',
    value: '10,000+',
    numericTarget: 10000,
    suffix: '+',
    label: 'Farmers Supported',
  },
  {
    id: 'acres',
    value: '5,000+',
    numericTarget: 5000,
    suffix: '+',
    label: 'Acres Under Guidance',
  },
  {
    id: 'projects',
    value: '250+',
    numericTarget: 250,
    suffix: '+',
    label: 'Agriculture Projects',
  },
  {
    id: 'satisfaction',
    value: '98%',
    numericTarget: 98,
    suffix: '%',
    label: 'Client Satisfaction',
  },
];
