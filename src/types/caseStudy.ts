export interface CaseStudyMetric {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  clientIndustry: string;
  summary: string;
  metrics: CaseStudyMetric[];
  problemStatement: string;
  architectureDescription: string;
  datasetDetails: string;
  modelDetails: string;
  results: string;
  productionMonitoring: string;
  technologies: string[];
}
