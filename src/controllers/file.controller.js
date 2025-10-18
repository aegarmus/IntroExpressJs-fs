import { crearArchivoTextoService, obtenerArchivoTextoService } from "../services/file.service.js";


export const crearArchivoTextoController = async(req, res) => {
    try {
        const texto = req.body
        const archivoData = await crearArchivoTextoService(texto)

        res.status(201).json({
            message: 'Archivo de texto creado con éxito',
            statusCode: 201,
            data: archivoData
        })
    } catch (error) {
        res.status(500).json({
            message: 'No pudimos crear el Archivo',
            statusCode: 500,
            error
        })
    }
};

export const obtenerArchivoTextoController = async(req, res) => {
    try {
        const archivoTexto = await obtenerArchivoTextoService()

        res.status(200).json({
            message: 'texto encontrado con exito',
            statusCode: 200,
            data: archivoTexto
        })
    } catch (error) {
        res.status(500).json({
          message: "No pudimos crear el Archivo",
          statusCode: 500,
          error,
        });
    }
}