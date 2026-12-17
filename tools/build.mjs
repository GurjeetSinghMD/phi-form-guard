// Requires only Node built-ins. Double-click the generated demo.html to use it.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
const base = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, base), 'utf8').replace(/\r\n/g, '\n');
const write = (file, text) => writeFileSync(new URL(file, base), text);
const rules = JSON.parse(read('rules.json'));
const encoded = JSON.stringify(rules, null, 2).replaceAll('\n', '\n  ');
const script = read('phi-form-guard.js').replace(/const rules = \{[\s\S]*?\n  \};\n  const compile/, () =>
  'const rules = ' + encoded + ';\n  const compile');
if (!script.includes('const rules = ' + encoded + ';')) throw Error('Cannot locate embedded rules');
if (/<\/script/i.test(script)) throw Error('Unsafe inline content');
const template = read('tools/demo.template.html');
const html = template.replace('/* GUARD */', () => script);
const hash = text => createHash('sha256').update(text).digest('base64');
const [lib, demo] = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g), match => match[1]);
if (lib !== script || !demo) throw Error('Cannot find both scripts');
const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
write('phi-form-guard.js', script);
write('demo.html', html.replace('__GUARD__', hash(lib)).replace('__DEMO__', hash(demo)).replace('__STYLE__', hash(style)));
