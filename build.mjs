// Собирает index.html из parts/*.html и вставляет style.css внутрь <style>.
// Так страница — один самодостаточный файл: её можно отдать и с GitHub Pages, и в предпросмотр панели.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const parts = readdirSync('parts').filter(f => f.endsWith('.html')).sort();
const html = parts.map(f => readFileSync('parts/' + f, 'utf8')).join('');
const css = readFileSync('style.css', 'utf8');
const out = html.replace(
  /<link rel="stylesheet" href="style\.css">/,
  '<style>\n' + css + '</style>'
);
if (out === html) throw new Error('не нашёл <link rel="stylesheet" href="style.css"> в parts/*.html');
writeFileSync('index.html', out);
console.log('index.html собран:', out.length, 'байт,', parts.length, 'частей');
