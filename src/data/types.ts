export type Platform = 'GitHub' | 'GitLab' | 'Zenodo';

export type Resolution =
  | 'Ultra-fine'
  | 'Fine'
  | 'Medium'
  | 'Coarse'
  | 'Column-averaged';

export type ProcessingType =
  | 'Retrieval Algorithm'
  | 'Inversion Modeling'
  | 'Plume Detection'
  | 'Flux Estimation'
  | 'Calibration/Validation'
  | 'Machine Learning-based'
  | 'Data Fusion';

export type Instrument =
  | 'TROPOMI/Sentinel-5P'
  | 'GOSAT/GOSAT-2'
  | 'MethaneSAT'
  | 'EMIT'
  | 'PRISMA'
  | 'Landsat'
  | 'Airborne (AVIRIS/GAO)'
  | 'Ground-based'
  | 'Multi-instrument';

export type DataAvailability =
  | 'Open Access'
  | 'Restricted'
  | 'On Request'
  | 'Partial'
  | 'No Data';

export interface Repo {
  id: string;
  name: string;
  author: string;
  description: string;
  platform: Platform;
  url: string;
  stars: number;
  forks: number;
  lastUpdated: string; // ISO date
  license: string;
  languages: string[];
  keywords: string[];
  resolution: Resolution;
  processingType: ProcessingType;
  instrument: Instrument;
  dataAvailability: DataAvailability;
  readme: string;
  methodology: string;
  dependencies: string[];
  citation: string;
  doi: string | null;
  paperUrl: string | null;
  datasetUrl: string | null;
}

export type CategoryKey =
  | 'resolution'
  | 'processingType'
  | 'instrument'
  | 'dataAvailability';

export interface CategoryMeta {
  key: CategoryKey;
  label: string;
  options: readonly string[];
  colorClass: string; // tailwind classes for badge
  dotClass: string;
  chipTextClass: string;
  chipBgClass: string;
}
