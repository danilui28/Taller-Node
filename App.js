const express = require("express");
const app = express();
const port = 3000;
let siguienteId = 1;
let laptops = [];

app.use(express.json());

app.post('/laptops', (req, res)=>{
    console.log("Ingreso a creación de objeto Laptop");
    if(!req.body.marca){
        return res.status(400).json({"Mensaje ": "Faltan datos requeridos"});
    }
    req.body.id = siguienteId++;
    laptops.push(req.body);
    res.send(req.body);
})

app.get('/laptops/:id', (req, res) => {
    const id = req.params.id;
    console.log("Consultar datos por id");
    const laptopEncontrada = laptops.find((laptop) => laptop.id == id);
    if(laptopEncontrada) {
        res.send(laptopEncontrada);
    } else {
        return res.status(404).json({"Mensaje ": "Laptop no encontrada"});
    }
    
})

app.put('/laptops/:id', (req, res) => {
    const id = req.params.id;
    console.log("Actualizar datos de la laptop");
    const laptopEncontrada = laptops.find((laptop) => laptop.id == id);
    if(!req.body.marca){
        return res.status(400).json({"Mensaje ": "Faltan datos requeridos"});
    }
    if(laptopEncontrada) {
        laptopEncontrada.marca = req.body.marca;
        laptopEncontrada.procesador = req.body.procesador;
        laptopEncontrada.memoria = req.body.memoria;
        laptopEncontrada.disco = req.body.disco;
        res.send(laptopEncontrada);
    } else {
        return res.status(404).json({"Mensaje ": "Laptop no encontrada"});
    }
    
})

app.delete('/laptops/:id', (req, res) => {
    const id = req.params.id;
    console.log("Eliminar datos de una laptop");
    const laptopEncontrada = laptops.find((laptop) => laptop.id == id);
    if(laptopEncontrada) {
        laptops = laptops.filter(laptop => laptop.id != id);
        res.send({"Mensaje ": "Laptop eliminada"});
    } else {
        return res.status(404).json({"Mensaje ": "Laptop no encontrada"});
    }
    
})

app.get('/laptops', (req, res) => {
    console.log("Consultar todos los datos");
    console.log(req.body);
    res.send(laptops);
})

app.listen(port, ()=>{
    console.log("Servidor iniciado correctamente en el puerto " + port);
})
