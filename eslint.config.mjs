// n8n's own lint config: the same rules its community-package scanner checks
import { config } from '@n8n/node-cli/eslint';

export default [
	...config,
	{
		// The versioned node classes set `description` in the constructor, from the
		// base description that holds the icon (nodes/Aimfox/Aimfox.node.ts). The
		// rule only reads a `description` class field, so it can't see it here.
		files: ['nodes/Aimfox/v1/AimfoxV1.node.ts', 'nodes/Aimfox/v2/AimfoxV2.node.ts'],
		rules: { '@n8n/community-nodes/icon-validation': 'off' },
	},
];
