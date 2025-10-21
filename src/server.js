const http = require("http");
const logMessage = require("./utils/logger.js");
const users = require("./data/users.json");

const PORT = 3000;

const log = logMessage;

const server = http.createServer((req, res) =>{

    switch (req.url) {

        case '/':

            req.method ==="GET" ? (log.logMessage(`Fecha: ${Date()}\nMetodo: ${req.method}\nRuta: ${req.url}\n\n`), res.end('Bienvenido a Mini API')) : (res.statusCode = 400, res.end(`Codigo: ${res.statusCode}. Ruta no encontrada.`));
            break;
        case '/about':

            req.method === "GET" ? (log.logMessage(`Fecha: ${Date()}\nMetodo: ${req.method}\nRuta: ${req.url}\n\n`), res.end('API creada por Omar')) : (res.statusCode = 400, res.end(`Codigo: ${res.statusCode}. Ruta no encontrada.`));
            break;
        case '/time':

            let date = new Date();
            req.method === "GET" ? (log.logMessage(`Fecha: ${Date()}\nMetodo: ${req.method}\nRuta: ${req.url}\n\n`), res.end(`${date.getHours().toString()}:${date.getMinutes().toString()}:${date.getSeconds().toString()}`)) : (res.statusCode = 400, res.end(`Codigo: ${res.statusCode}. Ruta no encontrada.`));
            break;

        case '/users':

            req.method === "GET" ? (log.logMessage(`Fecha: ${Date()}\nMetodo: ${req.method}\nRuta: ${req.url}\n\n`), res.setHeader("Content-Type", "application/json", "charset=utf-8"), res.end(JSON.stringify(users))) : (res.statusCode = 400, res.end(`Codigo: ${res.statusCode}. Ruta no encontrada.`));
            break;
        default:
            res.statusCode = 400;
            res.end(`Codigo: ${res.statusCode}. Ruta no encontrada.`);
            break;
    }



});


server.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
   
});