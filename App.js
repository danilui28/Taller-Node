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
