// Offline restore CLI. The private key should only be mounted for a one-off,
// operator-controlled restore; never add it to the application service.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { restoreEncryptedBackup } from './backup.js';

function option(args, name) {
  const index = args.indexOf(name);
  if (index < 0 || !args[index + 1] || args[index + 1].startsWith('--')) {
    throw new Error(`Missing ${name}.`);
  }
  return args[index + 1];
}

async function main(args) {
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node server/src/restore.js --backup FILE --private-key PEM --output NEW_DATABASE_FILE');
    return;
  }
  const result = await restoreEncryptedBackup({
    backupPath: option(args, '--backup'),
    privateKeyFile: option(args, '--private-key'),
    outputPath: option(args, '--output'),
  });
  console.log(`[restore] authenticated SQLite snapshot restored and integrity-checked: ${path.basename(result.path)}`);
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath && import.meta.url === pathToFileURL(invokedPath).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`[restore] ${error instanceof Error ? error.message : 'unknown error'}`);
    process.exitCode = 1;
  });
}
