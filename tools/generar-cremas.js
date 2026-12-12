const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const src = path.join(ROOT, 'data', 'cremas.json');
const outPath = path.join(ROOT, 'js', 'cremas.js');
const items = JSON.parse(fs.readFileSync(src, 'utf8'));
const products = items.map(function(c){
  var beneficio = c.beneficio || '';
  var linea = c.linea || '';
  var ingredientes = c.ingredientes || [];
  var precio = typeof c.precio === 'number' ? c.precio : 500;
  var stock = typeof c.stock === 'number' ? c.stock : 10;
  var disponible = c.disponible !== false && stock > 0;
  var desc = (linea ? linea + '. ' : '') + 'Con ' + ingredientes.join(', ').toLowerCase() + '.';
  return {
    id: c.id,
    name: c.nombre,
    slug: c.slug,
    sinonimos: [],
    scientific: beneficio || linea,
    category: 'cremas',
    categoriaLabel: 'Cremas',
    grupo: c.grupo || '',
    grupoLabel: c.grupoLabel || '',
    linea: linea,
    beneficio: beneficio,
    ingredientes: ingredientes,
    desc: desc,
    botanicalDesc: desc,
    price: '$' + precio,
    priceNum: precio,
    img: c.imagen || 'img/cremas-general.webp',
    img2: c.imagen480 || '',
    imageClass: '',
    fallbackImg: 'img/placeholder/mandala.svg',
    props: ingredientes.slice(),
    familia: '',
    toxicidad: 'NO_DETERMINADA',
    toxicidadLabel: 'Sin determinar',
    alerta: '',
    alertaTitulo: '',
    alertaCuerpo: '',
    alertaNota: '',
    alertClass: '',
    stock: stock,
    disponible: disponible,
    vendible: disponible,
    usos: [],
    preparacion: [],
    precauciones: 'Uso externo. Realizar prueba de parche antes de usar. Consultá con un profesional de la salud ante dudas o afecciones.',
    palabrasClave: ingredientes.concat([linea, c.grupoLabel || '', beneficio, c.nombre]).filter(Boolean),
    presentaciones: [{ sku: c.id + '-01', formato: 'Pote', precio: precio, stock: stock, disponible: disponible }],
    fichaBotanica: false,
    origen: 'crema'
  };
});
var out = '/* DORILA - cremas generadas desde data/cremas.json.\n   No editar a mano: corré "node tools/generar-cremas.js". */\nvar DORILA_CREMAS = ' + JSON.stringify(products, null, 2) + ';\nif (typeof module !== "undefined") module.exports = DORILA_CREMAS;\n';
fs.writeFileSync(outPath, out, 'utf8');
console.log('OK js/cremas.js <- data/cremas.json (' + products.length + ' cremas)');
