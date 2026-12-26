#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');

function main() {
  const event = process.argv[2] || 'bounty_update';
  const message = process.argv[3] || 'Bounty status changed';
  const timestamp = new Date().toLocaleTimeString('id-ID');

  const band = `
╔═════════════════════════════════════════════════════════════════╗
║  🎯 BOUNTY NOTIFICATION                                          ║
║  ${timestamp}                                                    ║
║                                                                  ║
║  ${message.padEnd(64)}║
║                                                                  ║
║  Event: ${event.padEnd(53)}║
╚═════════════════════════════════════════════════════════════════╝
`;

  console.log(band);

  const logDir = path.join(os.homedir(), '.claude', 'logs');
  const logFile = path.join(logDir, 'bounty-notifications.log');
  try {
    if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });
    fs.appendFileSync(logFile, `[${new Date().toISOString()}] ${event}: ${message}\n`);
  } catch (e) {}
}

main();
