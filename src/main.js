import express from 'express'; //ES Module
/* const express = require('express')// CommonJs */
import rutasTexto from './routes/file.routes.js'

const app = express();

app.use(express.json())
app.use(express.text())

app.get('/pantufla', (req, res) => {
    res.status(200).json({
        message: 'Estamos aqui'
    })
}) 

app.use('/api/v1', rutasTexto)

app.listen(3000, () => {
    console.log(`Servidor corriendo en el puerto 3000`)
})