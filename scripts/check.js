// Static checks: JS syntax, and that local href/src/script references resolve.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
let errors = 0;
const fail = m => { console.error('FAIL ' + m); errors++; };
for (const f of fs.readdirSync(path.join(root, 'js')))
  try { execFileSync(process.execPath, ['--check', path.join(root, 'js', f)], { stdio: 'pipe' }); }
  catch (e) { fail('syntax error in js/' + f + '\n' + e.stderr); }
for (const f of fs.readdirSync(root).filter(x => x.endsWith('.html'))) {
  const html = fs.readFileSync(path.join(root, f), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"#?:]+\.(?:html|js|css))"/g))
    if (!fs.existsSync(path.join(root, m[1]))) fail(`${f} references missing ${m[1]}`);
}
if (errors) process.exit(1);
console.log('All checks passed');
