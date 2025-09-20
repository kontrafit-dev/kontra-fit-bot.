// Importaciones
const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');

// Archivo JSON para guardar datos
const DATA_FILE = 'data.json';

// Inicializar datos si no existe
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ pedidos: [] }, null, 2));
}

// Configura el cliente de WhatsApp
const client = new Client();

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('Escanea este código QR con WhatsApp para iniciar sesión');
});

client.on('ready', () => {
    console.log('WhatsApp listo! 🌙');
});

// Función para leer datos del JSON
function readData() {
    return JSON.parse(fs.readFileSync(DATA_FILE));
}

// Función para guardar datos en JSON
function saveData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Catálogo de productos de Kontra Fit
const catalogo = {
    camiseta: [
        { id: 1, color: 'Negra', tallas: ['S', 'M', 'L'], precio: 35000 },
        { id: 2, color: 'Blanca', tallas: ['S', 'M', 'L'], precio: 35000 }
    ],
    leggins: [
        { id: 1, color: 'Negro', tallas: ['S', 'M', 'L'], precio: 50000 },
        { id: 2, color: 'Gris', tallas: ['S', 'M', 'L'], precio: 50000 }
    ]
};

// Manejar mensajes entrantes
client.on('message', message => {
    const msg = message.body.toLowerCase();
    console.log('Mensaje recibido:', msg);

    if (msg.includes('hola')) {
        message.reply('¡Hola! 👋 Bienvenido(a) a Kontra Fit 🖤\nEscribe el producto que deseas: Camiseta o Leggins');
    } else if (msg.includes('camiseta') || msg.includes('leggins')) {
        const producto = msg.includes('camiseta') ? 'camiseta' : 'leggins';
        let resp = `Estos son nuestros ${producto}s disponibles:\n`;
        catalogo[producto].forEach(p => {
            resp += `${p.id}️⃣ ${p.color} - Tallas: ${p.tallas.join(', ')} - $${p.precio}\n`;
        });
        resp += 'Escribe el número del producto que deseas';
        message.reply(resp);
    } else if (['1', '2'].includes(msg)) {
        const pedidos = readData();
        pedidos.pedidos.push({ producto: msg, cliente: message.from });
        saveData(pedidos);
        message.reply(`¡Perfecto! Has seleccionado el producto ${msg}. Por favor, escribe la talla deseada (S, M, L)`);
    } else if (['s', 'm', 'l'].includes(msg)) {
        message.reply(`¡Gracias! Has seleccionado talla ${msg.toUpperCase()}.\nPuedes pagar con Nequi, Daviplata o Contra entrega.\nCuando quieras finalizar tu pedido, escribe "Confirmar pedido"`);
    } else if (msg.includes('confirmar pedido')) {
        message.reply('¡Pedido confirmado! Gracias por comprar en Kontra Fit 🖤');
    } else {
        message.reply('No entendí tu mensaje 😅. Escribe "Camiseta" o "Leggins" para ver nuestros productos.');
    }
});

// Inicializar cliente
client.initialize();