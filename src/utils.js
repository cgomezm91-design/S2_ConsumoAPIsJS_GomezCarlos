/**
 * Transforma los datos de la API en una estructura limpia para el DOM
 * Usa destructuracion y retorna nuevos objetos sin mutar el arreglo original
 * 
 * @param {Array} rawProducts
 * @returns {Array}
 */

export function transformProducts(rawProducts) {
    return rawProducts.map(({ id, title, price, category, image, rating}) => {
        const { rate= 0, count=0 } = rating || {};

        return {
            id,
            title: title.trim(),
            price: Number(price),
            formattedPrice: `$${Number(price).toFixed(2)}`,
            category,
            image,
            ratingText: `★ ${rate} (${count})`,
        };
    });
}

/**
 * Obtiene categorias unicas ordenadas alfabeticamente usando Set y spread
 * 
 * @param {Array} products
 * @returns {Array<string>}
 */
export function extractCategories(products) {
    return [... new Set(products.map(({ category }) => category))].sort();
}

/**
 * Filtra productos por categoria y termino de busqueda sin mutar el arreglo original 
 * 
 * @param {Array} products
 * @param {{ category: string, searchTerm: string }} criteria
 * @returns {Array}
 */
export function filterProducts(products, { category, searchTerm }) {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
        const matchesCategory = category === "all" || product.category === category;
        const matchesSearch = product.title.toLowerCase().includes(normalizedSearch);
        return matchesCategory && matchesSearch;
    });
}

/**
 * Calcula estadisticas resumidas, como el total o precios promedio, usando reduce
 * 
 * @param {Array} products
 * @returns {{ total: number, averagePrice: string }}
 */
export function calculateSummary(products) {
    const total = products.length;
    if (total === 0) {
        return { total: 0, averagePrice: "$0.00" };
    }

    const totalPrice = products.reduce((acc, { price }) => acc + price, 0);
    const average = totalPrice / total;

    return {
        total,
        averagePrice: `$${average.toFixed(2)}`,
    };
}