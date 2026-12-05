const API_URL = "https://fakestoreapi.com/products";

/**
 * Consume la lista de productos desde la API
 * Valida fallos de red, codigos HTTP erroneos y respuestas vacias o invalidas
 * 
 * @returns {Promise<Array>} Arreglo de productos
 */

export async function fetchProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Error HTTP ${response.status}: No se pudieron obtener los datos.`);
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("La API devolvió una respuesta vacía o con una estructura inesperada.");
        }

        return data;
    }
    catch (error) {
        // Diferencia fallos de red de otros errores controlados
        if (error instanceof TypeError) {
            throw new Error("Error de conexión, verifica tu acceso a intenet o el estado de la API.");
        }
        throw error;
    }
}