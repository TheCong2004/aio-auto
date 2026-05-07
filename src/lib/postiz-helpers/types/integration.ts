/**
 * Integration type definition for postiz
 */
export interface Integration {
  id: string;
  type: string;
  identifier: string;
  disabled: boolean;
  customer?: {
    id: string;
    name: string;
  };
  providerIdentifier: string;
  picture: string;
  [key: string]: any;
}
