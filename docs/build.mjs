// Bin-independent static build: the fluixi bin is not linked in fresh CI or Cloudflare installs.
import { loadConfig } from '@fluixi/start/config';
import { build } from '@fluixi/start/commands';

await build(await loadConfig());
