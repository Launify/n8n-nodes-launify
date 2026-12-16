const { execFileSync } = require('node:child_process');
const { copyFileSync, rmSync } = require('node:fs');

rmSync('dist', { recursive: true, force: true });
execFileSync(process.execPath, [require.resolve('typescript/bin/tsc')], { stdio: 'inherit' });

// n8n reads the icon and the node metadata from dist next to the compiled node
for (const file of ['launify.svg', 'Launify.node.json']) {
	copyFileSync(`nodes/Launify/${file}`, `dist/nodes/Launify/${file}`);
}
