/** Maps the human font names used in work.ts to the CSS font-family stacks we load. */
const MAP: Record<string, string> = {
  Fraunces: "'Fraunces Variable', Georgia, serif",
  Cormorant: "'Cormorant Variable', Georgia, serif",
  'Bodoni Moda': "'Bodoni Moda Variable', 'Didot', Georgia, serif",
  Anybody: "'Anybody Variable', 'Arial Black', sans-serif",
  'Bricolage Grotesque': "'Bricolage Grotesque Variable', system-ui, sans-serif",
  'Familjen Grotesk': "'Familjen Grotesk Variable', system-ui, sans-serif",
  'Josefin Sans': "'Josefin Sans Variable', 'Futura', sans-serif",
  Jost: "'Jost Variable', 'Futura', sans-serif",
  'Instrument Serif': "'Instrument Serif', Georgia, serif",
  'EB Garamond': "'EB Garamond Variable', Georgia, serif",
  Mukta: "'Mukta', system-ui, sans-serif",
  Archivo: "'Archivo Variable', system-ui, sans-serif",
  Figtree: "'Figtree Variable', system-ui, sans-serif",
  Newsreader: "'Newsreader Variable', Georgia, serif",
};
export const fontStack = (name: string) => MAP[name] ?? MAP['Familjen Grotesk'];
