/** Maps the human font names used in work.ts to the CSS font-family stacks we load. */
const MAP: Record<string, string> = {
  Fraunces: "'Fraunces Variable', Georgia, serif",
  Cormorant: "'Cormorant Variable', Georgia, serif",
  'Bodoni Moda': "'Bodoni Moda Variable', 'Didot', Georgia, serif",
  Anybody: "'Anybody Variable', 'Arial Black', sans-serif",
  'Bricolage Grotesque': "'Bricolage Grotesque Variable', system-ui, sans-serif",
  'Familjen Grotesk': "'Familjen Grotesk Variable', system-ui, sans-serif",
};
export const fontStack = (name: string) => MAP[name] ?? MAP['Familjen Grotesk'];
