import type { CategoryMeta } from './types';

export const RESOLUTIONS = [
  'Ultra-fine',
  'Fine',
  'Medium',
  'Coarse',
  'Column-averaged',
] as const;

export const PROCESSING_TYPES = [
  'Retrieval Algorithm',
  'Inversion Modeling',
  'Plume Detection',
  'Flux Estimation',
  'Calibration/Validation',
  'Machine Learning-based',
  'Data Fusion',
] as const;

export const INSTRUMENTS = [
  'TROPOMI/Sentinel-5P',
  'GOSAT/GOSAT-2',
  'MethaneSAT',
  'EMIT',
  'PRISMA',
  'Landsat',
  'Airborne (AVIRIS/GAO)',
  'Ground-based',
  'Multi-instrument',
] as const;

export const DATA_AVAILABILITY = [
  'Open Access',
  'Restricted',
  'On Request',
  'Partial',
  'No Data',
] as const;

export const CATEGORIES: CategoryMeta[] = [
  {
    key: 'resolution',
    label: 'Resolution',
    options: RESOLUTIONS,
    colorClass: 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-900/40 dark:text-sky-300 dark:border-sky-800',
    dotClass: 'bg-sky-500',
    chipTextClass: 'text-sky-700 dark:text-sky-300',
    chipBgClass: 'bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800',
  },
  {
    key: 'processingType',
    label: 'Processing Type',
    options: PROCESSING_TYPES,
    colorClass: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800',
    dotClass: 'bg-emerald-500',
    chipTextClass: 'text-emerald-700 dark:text-emerald-300',
    chipBgClass: 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800',
  },
  {
    key: 'instrument',
    label: 'Instrument',
    options: INSTRUMENTS,
    colorClass: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-800',
    dotClass: 'bg-amber-500',
    chipTextClass: 'text-amber-700 dark:text-amber-300',
    chipBgClass: 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800',
  },
  {
    key: 'dataAvailability',
    label: 'Data Availability',
    options: DATA_AVAILABILITY,
    colorClass: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-800',
    dotClass: 'bg-rose-500',
    chipTextClass: 'text-rose-700 dark:text-rose-300',
    chipBgClass: 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800',
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
);
