import { crearArchivo, leerArchivo } from "../utils/file.util.js"


export const crearArchivoTextoService = async(texto) => {
    try {
        const archivoTexto = await crearArchivo('./src/files/texto.txt', texto)
        return archivoTexto
    } catch (error) {
        console.error("Error al crear un archivo de texto", error);
        throw new Error("Error al crear un archivo de texto", error);
    }
}

export const obtenerArchivoTextoService = async() => {
    try {
        const texto = await leerArchivo('./src/files/texto.txt')
        return texto
    } catch (error) {
        
        console.error("Error al leer un archivo de texto", error);
        throw new Error("Error al leer un archivo de texto", error);
    }
}