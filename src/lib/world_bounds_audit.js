const fs = require('fs');
const path = require('path');

// GLB root node axis & orientation audit
const glbPath = path.resolve(__dirname, '../../public/models/nitro-anv15-41.glb');
if (!fs.existsSync(glbPath)) {
  console.log('GLB file not found:', glbPath);
  process.exit(1);
}
const buf = fs.readFileSync(glbPath);
const jsonChunkLen = buf.readUInt32LE(12);
const jsonBuf = buf.subarray(20, 20 + jsonChunkLen);
const gltf = JSON.parse(jsonBuf.toString('utf8'));

console.log('--- AXIS & ORIENTATION ANALYSIS ---');
console.log('Root Node [3] Translation:', gltf.nodes[3].translation || [0,0,0]);
console.log('Root Node [3] Scale:', gltf.nodes[3].scale || [1,1,1]);
console.log('Root Node [3] Rotation:', gltf.nodes[3].rotation || [0,0,0,1]);
