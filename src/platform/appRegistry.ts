import type { ComponentType } from 'react';
import {EXAMPLE_PREVIEW, OES_PREVIEW, SLIDEBOOK_PREVIEW, RSTORIES_PREVIEW } from '../assets';
import type { RegistryEntryWithPreview } from './registryTypes';

export type AppRegistryEntry = RegistryEntryWithPreview & {
  type: string;
  responsible: string;
  email: string;
  status: string;
  version: string;
  data: string;
  data_update: string;
  route: string;
  loader: () => Promise<{ default: ComponentType }>;
};

export const appRegistry: AppRegistryEntry[] = [
  {
    name: 'SlideBookApp',
    displayName: 'SlideBook',
    type: 'analytical',
    responsible: 'Edgar Treischl',
    email: 'edgar.treischl@isb.bayern.de',
    status: 'planed',
    version: '0.0.0.1',
    data: 'unknown',
    data_update: 'unknown',
    route: '/slidebook',
    description: 'All public slides in one place.',
    previewImage: SLIDEBOOK_PREVIEW,
    previewAlt: 'Vorschau der SlideBook App.',
    allowedRoles: ['user', 'admin'],
    // @ts-expect-error - Federated module, type definition not available at compile time
    loader: () => import('slidebook/App'),
  },
  {
    name: 'class',
    displayName: 'Klassenwiederholungen',
    type: 'analytical',
    responsible: 'Edgar Treischl',
    email: 'edgar.treischl@isb.bayern.de',
    status: 'released',
    version: '1.0.0',
    data: 'Bayern Schulen in Zahlen',
    data_update: 'yearly',
    route: '/class',
    description: 'Befunde der Klassenwiederholungen anhand Bayern Schulen in Zahlen.',
    previewImage: EXAMPLE_PREVIEW,
    previewAlt: 'Vorschau der Klassenwiederholungen App.',
    allowedRoles: ['user', 'admin'],
    // @ts-expect-error - Federated module, type definition not available at compile time
    loader: () => import('class/KlassenWiederholungApp'),
  },
  {
    name: 'rstories',
    displayName: 'R Stories',
    type: 'analytical',
    responsible: 'Edgar Treischl',
    email: 'edgar.treischl@isb.bayern.de',
    status: 'planed',
    version: '1.0.0',
    data: 'None',
    data_update: 'yearly',
    route: '/rstories',
    description: 'My Story book for R, Python, and JS.',
    previewImage: RSTORIES_PREVIEW,
    previewAlt: 'Vorschau der R Stories.',
    allowedRoles: ['user', 'admin'],
    // @ts-expect-error - Federated module, type definition not available at compile time
    loader: () => import('rstories/App'),
  },
];
