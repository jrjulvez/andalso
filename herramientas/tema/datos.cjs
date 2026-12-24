// Saca el ejemplo para la página. Uso: node herramientas/tema/datos.cjs
const fs = require('fs'), path = require('path'), { sucesos } = require('./ia2030.cjs');
fs.writeFileSync(path.join(__dirname, '../../laboratorio/tema/datos.js'), '// Generado por herramientas/tema/datos.cjs a partir de ia2030.cjs. No tocar a mano.\nconst EJEMPLO = { id: "ia2030", titulo: "La IA hasta 2030", sucesos: [\n' + sucesos.map(s => JSON.stringify(s)).join(',\n') + '\n] };\n');
