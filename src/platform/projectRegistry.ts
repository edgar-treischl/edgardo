import type { RegistryEntryWithPreview } from './registryTypes';
import { CONFIGR_PREVIEW } from '../assets';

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
];
