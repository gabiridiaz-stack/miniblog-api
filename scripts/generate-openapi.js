// Genera openapi.json (raíz) a partir de src/docs/openapi.yaml
// Uso: npm run docs:generate
const fs = require('fs');
const path = require('path');
const YAML = require('yamljs');

const source = path.join(__dirname, '..', 'src', 'docs', 'openapi.yaml');
const output = path.join(__dirname, '..', 'openapi.json');

const doc = YAML.load(source);
fs.writeFileSync(output, JSON.stringify(doc, null, 2) + '\n');
console.log('openapi.json generado correctamente');
