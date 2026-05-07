// @ts-ignore
import Uppy, { BasePlugin } from '@uppy/core';
// @ts-ignore
import XHRUpload from '@uppy/xhr-upload';

export const getUppyUploadPlugin = (
  storageProvider: string,
  fetch: any,
  backendUrl: string,
  transloadit?: string
) => {
  return {
    plugin: XHRUpload,
    options: {
      endpoint: `${backendUrl}/media/upload`,
      formData: true,
      fieldName: 'file',
      headers: {
        'x-storage-provider': storageProvider,
      }
    },
  };
};
