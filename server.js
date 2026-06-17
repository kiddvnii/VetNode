const express = require('express');
const path = require('path');
const db = require('./confing/db');
const consultasRoutes = require('./routes/consultas');
const app = express();
const puerto = 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/consultas', consultasRoutes);

const iniciarServidor = async () => {
    try {
        await db.query('SELECT 1');
        app.listen(puerto, () => 
            {
            console.log(`ALOOO EL PROGAMA ESTA WENO LOCOO AQUI LO PUEDES VER http://localhost:3000`);
        });
    } catch (error) {
        console.log('ALO TIENE ERROR EN LA BASE DE DATOS QUIZAS NO LA TIENE PUESTA AUN O ESTA APAGADA');
    }
};
iniciarServidor();