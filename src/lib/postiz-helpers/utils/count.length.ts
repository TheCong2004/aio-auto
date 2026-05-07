export const textSlicer = (identifier: string, max: number, text: string) => {
  if (!text) return { start: 0, end: 0 };
  return {
    start: 0,
    end: text.length > max ? max : text.length
  };
};
