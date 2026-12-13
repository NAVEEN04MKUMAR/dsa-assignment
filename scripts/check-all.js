#!/usr/bin/env node
// Syntax-check and run every JavaScript solution, then compile and run every
// Java file (if a JDK is installed). Exits with code 1 if anything fails.
//
//   npm run check          # JS + Java
//   node scripts/check-all.js --js-only

const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const JS_DIRS = ['topics', 'striver-sde-sheet'];
const JAVA_DIRS = ['striver-sde-sheet', path.join('notes', 'java-examples')];

function walk(dir, ext, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, ext, files);
    else if (entry.name.endsWith(ext)) files.push(full);
  }
  return files.sort();
}

function run(cmd, args) {
  return spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8', timeout: 30000 });
}

let failures = 0;
function report(ok, label, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) {
    failures++;
    if (detail) console.log(detail.trim().split('\n').slice(0, 8).map((l) => `      ${l}`).join('\n'));
  }
}

// JavaScript: node --check, then run the demo.
for (const file of JS_DIRS.flatMap((d) => walk(path.join(ROOT, d), '.js'))) {
  const rel = path.relative(ROOT, file);
  const check = run(process.execPath, ['--check', file]);
  if (check.status !== 0) {
    report(false, `${rel} (syntax)`, check.stderr);
    continue;
  }
  const exec = run(process.execPath, [file]);
  report(exec.status === 0, rel, exec.stderr);
}

// Java: compile each folder into a temp dir outside the repo, then run each class.
if (!process.argv.includes('--js-only')) {
  const javac = run('javac', ['-version']);
  if (javac.error) {
    console.log('SKIP  Java (javac not found)');
  } else {
    for (const dir of JAVA_DIRS) {
      for (const folder of new Set(walk(path.join(ROOT, dir), '.java').map((f) => path.dirname(f)))) {
        const sources = walk(folder, '.java').filter((f) => path.dirname(f) === folder);
        const out = fs.mkdtempSync(path.join(os.tmpdir(), 'dsa-java-'));
        const compile = run('javac', ['--release', '17', '-d', out, ...sources]);
        report(compile.status === 0, `javac ${path.relative(ROOT, folder)} (${sources.length} files)`, compile.stderr);
        if (compile.status === 0) {
          for (const src of sources) {
            const cls = path.basename(src, '.java');
            const exec = run('java', ['-cp', out, cls]);
            report(exec.status === 0, `java ${cls}`, exec.stderr);
          }
        }
        fs.rmSync(out, { recursive: true, force: true });
      }
    }
  }
}

console.log(failures === 0 ? '\nAll checks passed.' : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
