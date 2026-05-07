'use client';

export const deleteDialog = async (
  message: string,
  confirmText: string = 'Confirm',
  title: string = 'Confirm Delete',
  cancelText: string = 'Cancel'
): Promise<boolean> => {
  return new Promise((resolve) => {
    // Create a modal for confirmation
    const result = window.confirm(message);
    resolve(result);
  });
};
