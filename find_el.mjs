import fs from 'fs';
import { parse } from 'node-html-parser';
const html = fs.readFileSync('dist/index.html', 'utf8');
const root = parse(html);
const els = root.querySelectorAll('div#root > div > main > div > div:nth-of-type(2) > div > p');
console.log(els.map(e => e.outerHTML));
