const express = require("express");
const app = express();
const port = 3000;
let siguienteId = 1;
let laptops = [
            {
            id: 1,
            marca: "HP",
            procesador: "Intel Core i5",
            memoria: "8 GB",
            disco: "512 GB SSD"
        },
        {
            id: 2,
            marca: "Dell",
            procesador: "Intel Core i7",
            memoria: "16 GB",
            disco: "1 TB SSD"
        },
        {
            id: 3,
            marca: "Lenovo",
            procesador: "AMD Ryzen 5",
            memoria: "8 GB",
            disco: "512 GB SSD"
        },
        {
            id: 4,
            marca: "Asus",
            procesador: "Intel Core i9",
            memoria: "32 GB",
            disco: "1 TB SSD"
        },
        {
            id: 5,
            marca: "Acer",
            procesador: "Intel Core i3",
            memoria: "8 GB",
            disco: "256 GB SSD"
        }
];

app.use(express.json());

app.post('/laptops', (req, res)=>{
    console.log("Ingreso a creación de objeto Laptop");
    if(!req.body.marca){
        return res.status(400).json({"Mensaje ": "Faltan datos requeridos"});
    }
    req.body.id = siguienteId++;
    laptops.push(req.body);
    console.log(req.body);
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
        console.log("Código recibido por URL: " + id);
        console.log(req.body);
        res.send(req.body);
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
        console.log("Código recibido por URL: " + id);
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
