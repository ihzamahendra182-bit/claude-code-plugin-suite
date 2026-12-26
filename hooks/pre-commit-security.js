#!/usr/bin/env node
'use strict';

const { execSync } = require('child_process');
const fs = require('fs');

const SECRET_PATTERNS = [
  { name: 'AWS Access Key', regex: /AKIA[0-9A-Z]{16}/ },
  { name: 'GitHub Token', regex: /gh[pousr]_[A-Za-z0-9_]{36,}/ },
  { name: 'Stripe Key', regex: /sk_(live|test)_[0-9a-zA-Z]{24,}/ },
  { name: 'Slack Token', regex: /xox[baprs]-[0-9a-zA-Z\-]+/ },
  { name: 'Private Key', regex: /-----BEGIN\s+(RSA\s+)?PRIVATE\s+KEY-----/ },
  { name: 'JWT Token', regex: /eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/ },
  { name: 'Generic API Key', regex: /(api[_-]?key|apikey)[\s:=]+['"]?([A-Za-z0-9_\-]{20,})['"]?/i },
];

function getStagedFiles() {
  try {
    const output = execSync('git diff --cached --name-only', { encoding: 'utf8' });
    return output.trim().split('\n').filter(Boolean);
  } catch (e) {
    return [];
  }
}

function scanFile(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, 'utf8');
  const findings = [];
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    for (const { name, regex } of SECRET_PATTERNS) {
      if (regex.test(lines[i])) {
        findings.push({ file: filePath, line: i + 1, type: name });
      }
    }
  }
  return findings;
}

function main() {
  const stagedFiles = getStagedFiles();
  let allFindings = [];
  for (const file of stagedFiles) {
    allFindings = allFindings.concat(scanFile(file));
  }
  if (allFindings.length > 0) {
    console.error('\n🚨 Bounty Guard: Secrets detected! Commit blocked.\n');
    for (const f of allFindings) {
      console.error(`  [${f.type}] ${f.file}:${f.line}`);
    }
    console.error('\nRemove these secrets before committing.\n');
    process.exit(1);
  }
  console.log('✅ Pre-commit security check passed — no secrets found.');
  process.exit(0);
}
main();
