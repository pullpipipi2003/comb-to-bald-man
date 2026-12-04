import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const pitch =
  'Suction-cup radar detector, $29—stick it on the cab glass, and when the foreman asks why half a mile took all shift, tell him state troopers were clocking your steamroller.';

writeFileSync(`${out}/entry.txt`, pitch, 'utf8');
