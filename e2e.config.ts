import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

const app = { url: new URL('app/index.html', import.meta.url).href };

export default {
  targets: [
    { name: 'chromium', engine: web(), app },
    { name: 'webkit', engine: web({ browser: 'webkit' }), app },
  ],
} satisfies E2EConfig;
