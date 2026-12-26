#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const home = require('os').homedir();
const claudeDir = path.join(home, '.claude');
const pluginsDir = path.join(claudeDir, 'plugins');
const hooksDir = path.join(claudeDir, 'hooks');

console.log('🔧 Installing Claude Code Plugin Suite...\n');

// Ensure directories exist
[claudeDir, pluginsDir, hooksDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`  Created: ${dir}`);
  }
});

// Copy plugin files
const sourceDir = __dirname;
const files = [
  { src: path.join(sourceDir, 'plugins', 'bounty-theme.json'), dst: path.join(pluginsDir, 'bounty-theme.json') },
  { src: path.join(sourceDir, 'hooks', 'pre-commit-security.js'), dst: path.join(hooksDir, 'pre-commit-security.js') },
  { src: path.join(sourceDir, 'hooks', 'bounty-notification.js'), dst: path.join(hooksDir, 'bounty-notification.js') },
  { src: path.join(sourceDir, 'status-line', 'bounty-status-line.js'), dst: path.join(pluginsDir, 'bounty-status-line.js') },
];

files.forEach(({ src, dst }) => {
  try {
    fs.copyFileSync(src, dst);
    fs.chmodSync(dst, 0o755);
    console.log(`  Installed: ${path.basename(dst)}`);
  } catch (e) {
    console.error(`  Failed: ${path.basename(dst)} — ${e.message}`);
  }
});

console.log('\n✅ Installation complete!');
console.log('\nNext steps:');
console.log('  1. Add the settings from README.md to your ~/.claude/settings.json');
console.log('  2. Restart Claude Code');
console.log('  3. Enjoy your bounty-hunting setup!');
