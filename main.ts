import fs from 'node:fs';

// One reusable fill-in subject-line formula plus one filled example.
// Total entry: 28 words (limit: under 40).
const entry = [
  'Formula: [First name], [trigger] is costing [team] [number]; can I show the [days]-day fix?',
  'Example: Maya, mobile checkout errors cost shoppers 18%; can I show the 3-day fix?',
  '',
].join('\n');

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry);
console.log('Wrote /output/entry.txt:', entry.trim().split(/\s+/).length, 'words');
