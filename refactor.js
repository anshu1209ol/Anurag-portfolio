const fs = require('fs');
const path = require('path');

const tsxPath = path.join('c:/Users/Asus/Downloads/modern-personal-portfolio/src', 'App.tsx');
let content = fs.readFileSync(tsxPath, 'utf8');

const repls = [
  [/bg-\[\#0B1120\]/g, 'bg-slate-50'],
  [/\btext-slate-300\b/g, 'text-slate-600'],
  [/\btext-slate-400\b/g, 'text-slate-500'],
  [/\btext-slate-500\b/g, 'text-slate-400'],
  [/\btext-white\b/g, 'text-slate-900'],
  [/\btext-\[\#FF7F5C\]\b/g, 'text-indigo-600'],
  [/\bbg-\[\#FF7F5C\]\b/g, 'bg-indigo-600'],
  [/\bborder-\[\#FF7F5C\]\b/g, 'border-indigo-600'],
  [/\bshadow-\[\#FF7F5C\]\b/g, 'shadow-indigo-600'],
  [/\bfrom-\[\#FF7F5C\]\b/g, 'from-indigo-600'],
  [/\bto-\[\#ffaa5c\]\b/g, 'to-violet-500'],
  [/#FF7F5C/g, '#4F46E5'],
  [/#e56d4d/g, '#4338CA'],
  [/\bbg-slate-900\/50\b/g, 'bg-slate-50'],
  [/\bbg-slate-900\b/g, 'bg-white'],
  [/\bbg-slate-800\/20\b/g, 'bg-white shadow-sm'],
  [/\bbg-slate-800\/30\b/g, 'bg-white shadow-sm'],
  [/\bbg-slate-800\/50\b/g, 'bg-slate-100'],
  [/\bbg-slate-800\b/g, 'bg-slate-100'],
  [/\bborder-slate-800\/50\b/g, 'border-slate-200'],
  [/\bborder-slate-800\b/g, 'border-slate-200'],
  [/\bborder-slate-700\/50\b/g, 'border-slate-200'],
  [/\bborder-slate-700\/30\b/g, 'border-slate-200'],
  [/\bborder-slate-700\b/g, 'border-slate-200'],
  [/#0B1120/g, 'white'],
  [/border-white\/10/g, 'border-slate-200'],
  [/bg-indigo-600 text-slate-900/g, 'bg-indigo-600 text-white'],
  [/bg-indigo-600 rounded-2xl -z-10 opacity-20/g, 'bg-indigo-600 rounded-2xl -z-10 opacity-10'],
  [/text-green-500\/80/g, 'text-emerald-600 font-semibold']
];

for(const [regex, replacement] of repls) {
  content = content.replace(regex, replacement);
}

fs.writeFileSync(tsxPath, content);
console.log('Done!');
