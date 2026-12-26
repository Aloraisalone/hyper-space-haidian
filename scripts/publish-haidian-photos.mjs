import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const script = fileURLToPath(new URL('./publish-haidian-photos.py', import.meta.url));
const commands = process.platform === 'win32'
  ? [['py', '-3'], ['python'], ['python3']]
  : [['python3'], ['python']];

for (const [command, ...args] of commands) {
  const result = spawnSync(command, [...args, script, ...process.argv.slice(2)], {stdio: 'inherit'});
  if (result.error?.code === 'ENOENT') continue;
  if (result.error) throw result.error;
  process.exit(result.status ?? 1);
}
console.error('Photo publishing requires Python 3. Install it and add it to PATH.');
process.exit(1);
