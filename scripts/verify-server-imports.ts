import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const filesToScan = [
  path.join(root, 'server.ts'),
  ...fs
    .readdirSync(path.join(root, 'server'))
    .filter((f) => f.endsWith('.ts') && f !== 'store.ts')
    .map((f) => path.join(root, 'server', f)),
];

const importRe = /(?:import|export)\s+(?:[\s\S]*?from\s+)?['"](\.\.?\/[^'"]+)['"]/g;
const errors: string[] = [];

for (const file of filesToScan) {
  const relFile = path.relative(root, file);
  const src = fs.readFileSync(file, 'utf-8');
  for (const match of src.matchAll(importRe)) {
    const spec = match[1];
    const resolved = path.resolve(path.dirname(file), spec);
    if (!fs.existsSync(resolved)) {
      errors.push(`MISSING: ${relFile} -> ${spec} (${path.relative(root, resolved)})`);
      continue;
    }
    try {
      execSync(`git check-ignore -q "${path.relative(root, resolved)}"`, { cwd: root });
      errors.push(`GITIGNORED: ${relFile} -> ${path.relative(root, resolved)}`);
    } catch {
      // exit code 1 means NOT ignored — good!
    }
  }
}

if (errors.length > 0) {
  console.error('Server import verification FAILED:\n' + errors.join('\n'));
  process.exit(1);
}

console.log(`PASS: Verified ${filesToScan.length} server files — all relative imports exist and are not gitignored.`);
