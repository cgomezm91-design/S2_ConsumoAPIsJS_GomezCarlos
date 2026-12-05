const gridElement = document.getElementById("products-grid");
const statusElement = document.getElementById("status-message");
const summaryElement = document.getElementById("summary-bar");
const categorySelect = document.getElementById("category-filter");

/**
 * Muestra un mensaje de estado en la interfaz 
 * 
 * @param {string} message
 * @param {"info" | "success" | "error"} type
 */
export function showStatus(message, type = "info") {
    statusElement.textContent = message;
    statusElement.className = `status show ${type}`;
}

/**
 * Llena el selector de categorias manteniendo la opcion por defecto
 * 
 * @param {Array<string>} categories
 */
export function renderCategories(categories) {
    categorySelect.innerHTML = '<option value="all">Todas las categorías</option>';

    categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        categorySelect.appendChild(option);
    });
}

/**
 * Renderiza el resumen numerico en la barra superior 
 * 
 * @param {{ total: number, averagePrice: string }} sumary
 */
export function renderSummary({ total, averagePrice }) {
    summaryElement.innerHTML = `
    <span><strong>Productos mostrados:</strong> ${total}</span>
    <span><strong>Precio promedio:</strong> ${averagePrice}</span>
    `;
}

/**
 * Renderiza las tarjetas de productos en el DOM
 * 
 * @param {Array} products
 */
export function renderProducts(products) {
    gridElement.innerHTML = "";

    if (products.length === 0) {
        gridElement.innerHTML = "<p>No se encontraron productos con los filtros seleccionados.</p>";
        return;
    }

    const fragment = document.createDocumentFragment();

    products.forEach(({ title, formattedPrice, category, image, ratingText }) => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
        <img src="${image}" alt="${title}" loading="lazy" />
        <span class="card-category">${category}</span>
        <h2 class="card-title">${title}</h2>
        <div class="card-footer">
          <span class="card-price">${formattedPrice}</span>
          <span class="card-rating">${ratingText}</span>
        </div>
        `;
        fragment.appendChild(card);
    });

    gridElement.appendChild(fragment);
}