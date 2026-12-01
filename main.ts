const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// Angle: Solana's speed is measured against the slowest thing we know -- group-chat FOMO.
const text = "Solana: where transactions settle faster than your group chat can say 'buy the dip' and regret it.\n";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
