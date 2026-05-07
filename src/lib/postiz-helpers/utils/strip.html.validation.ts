/**
 * Strip HTML validation utility
 */
export const stripHtmlValidation = (
  type: string = 'none',
  html: string = '',
  option1: boolean = false,
  option2: boolean = false,
  option3: boolean = false
): string => {
  if (!html) return '';
  try {
    const div = document.createElement('div');
    div.innerHTML = html;
    const text = div.textContent || div.innerText || '';
    return text.trim();
  } catch {
    return '';
  }
};
