import type { RegistryEntryWithPreview } from './registryTypes';
import { CONFIGR_PREVIEW, REPORTMASTER_PREVIEW } from '../assets';

export type ProjectRegistryEntry = RegistryEntryWithPreview & {
  url: string;
  route: string;
};

export const projectRegistry: ProjectRegistryEntry[] = [
  {
    name: 'configr-cli',
    displayName: 'Configr CLI',
    route: '/configr-cli',
    url: 'https://edgar-treischl.github.io/configr-cli/',
    description: 'Command-line configuration tool for managing and validating project configurations.',
    previewImage: CONFIGR_PREVIEW,
    previewAlt: 'Configr CLI Preview',
    allowedRoles: ['user', 'admin'],
  },
  {
    name: 'reportmaster',
    displayName: 'ReportMaster',
    route: '/reportmaster',
    url: 'https://edgar-treischl.github.io/pyreporter/',
    description: 'A survey-report pipeline for automated school evaluation reports. PyReporter connects to LimeSurvey, processes survey responses, generates visualizations, and produces comprehensive PDF reports using Quarto.',
    previewImage: REPORTMASTER_PREVIEW,
    previewAlt: 'ReportMaster Preview',
    allowedRoles: ['user', 'admin'],
  },
];
