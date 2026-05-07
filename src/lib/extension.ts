// src/lib/extension.ts
declare global {
  interface Window {
    chrome: typeof chrome;
  }
}

export const EXTENSION_ID = "ncncagnhhigemlgiflfgdhcdpipadmmm";

export const sendToExtension = <T = any>(
  action: string,
  data: any = {}
): Promise<T> => {
  return new Promise((resolve, reject) => {
    if (!window.chrome?.runtime?.sendMessage) {
      reject(new Error("Chrome Extension API không khả dụng"));
      return;
    }

    window.chrome.runtime.sendMessage(
      EXTENSION_ID,
      { action, ...data },
      (response) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(response as T);
        }
      }
    );
  });
};

export const isExtensionAvailable = (): boolean => {
  return !!(window.chrome && window.chrome.runtime && window.chrome.runtime.sendMessage);
};