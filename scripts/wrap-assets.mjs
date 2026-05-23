// One-shot codemod: wraps every '/N.jpeg' / "/N.jpeg" string literal in src/ with asset()
// and injects the helper import. Idempotent (skips files already touched).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'src');
const STRING_RE = /(['"])\/(1|5|6|7|8|9|10|11|12|13|14|17|18|19|516)\.jpeg\1/g;
const SRC_ATTR_RE = /src=asset\(('|")\/[0-9]+\.jpeg\1\)/g; // not used; we build correct JSX below

function walk(dir, list = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, list);
    else if (/\.(jsx?|tsx?)$/.test(ent.name)) list.push(p);
  }
  return list;
}

function importPath(file) {
  const fromDir = path.dirname(file);
  let rel = path.relative(fromDir, path.join(ROOT, 'utils/asset')).replace(/\\/g, '/');
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel;
}

let touched = 0;
for (const file of walk(ROOT)) {
  let src = fs.readFileSync(file, 'utf8');
  if (!STRING_RE.test(src)) continue;
  STRING_RE.lastIndex = 0;

  // 1. Wrap string literals: '/X.jpeg' -> asset('/X.jpeg')
  let next = src.replace(STRING_RE, (_, q, n) => `asset('/${n}.jpeg')`);

  // 2. Fix JSX attribute form that the wrap broke:
  //    src=asset('/X.jpeg')  ->  src={asset('/X.jpeg')}
  //    image=asset('/X.jpeg') -> image={asset('/X.jpeg')}
  next = next.replace(/([A-Za-z_][\w-]*)=asset\((['"])\/([0-9]+\.jpeg)\2\)/g,
    (_, attr, q, n) => `${attr}={asset('/${n}')}`);

  // 3. Inject import if not present
  if (!/from\s+['"][^'"]*utils\/asset['"]/.test(next)) {
    const importLine = `import { asset } from '${importPath(file)}';`;
    // Place after the last existing import statement
    const lines = next.split('\n');
    let lastImport = -1;
    for (let i = 0; i < lines.length; i++) {
      if (/^\s*import\s/.test(lines[i])) lastImport = i;
      else if (lastImport >= 0 && lines[i].trim() !== '' && !/^\s*import\s/.test(lines[i])) break;
    }
    if (lastImport >= 0) {
      lines.splice(lastImport + 1, 0, importLine);
    } else {
      lines.unshift(importLine);
    }
    next = lines.join('\n');
  }

  if (next !== src) {
    fs.writeFileSync(file, next);
    touched++;
    console.log('updated:', path.relative(process.cwd(), file));
  }
}
console.log(`\nDone. ${touched} file(s) updated.`);
