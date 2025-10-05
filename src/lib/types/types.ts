export type Inscription = {
  dataB64: string;
  contentType: string;
};

/**
 * MAP (Magic Attribute Protocol) metadata object with stringified values for writing to the blockchain
 * @typedef {Object} MAP
 * @property {string} app - Application identifier
 * @property {string} type - Metadata type
 * @property {string} [prop] - Optional. Additional metadata properties
 */
export type MAP = {
  app: string;
  type: string;
  [prop: string]: string;
};