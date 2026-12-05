import { fetchProducts } from "./api.js";
import { transformProducts, extractCategories, filterProducts, calculateSummary } from "./utils.js";
import { showStatus, renderCategories, renderSummary, renderProducts } from "./dom.js";

// Estado inmutable en memoria con los productos transformados 
let allProducts = [];

const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("search-input");
const reloadBtn = document.getElementById("reload-btn");

/**
 * Aplica los filtros activos y actualiza la vista y el resumen
 */
function applyFiltersAndRender() {
    const criteria = {
        category: categoryFilter.value,
        searchTerm: searchInput.value,
    };

    const filtered = filterProducts (allProducts, criteria);
    const summary = calculateSummary (filtered);

    renderProducts(filtered);
    renderSummary(summary);
}

/**
 * Flujo principal: solicita datos, los procesa y actualiza el DOM
 */
async function loadCatalog() {
    showStatus("Cargando productos desde la API...", "info");

    try{
        const rawData = await fetchProducts();
        allProducts = transformProducts(rawData);

        const categories = extractCategories(allProducts);
        renderCategories(categories);
        applyFiltersAndRender();

        showStatus(`Se cargaron ${allProducts.length} productos correctamente.`, "success");
    }
    catch (error) {
        allProducts = [];
        renderProducts([]);
        renderSummary({ total: 0, averagePrice: "$0.00" });
        showStatus(error.message, "error");
        console.error("Error al cargar el catalogo:", error);
    }
}

// Eventos de interaccion 
categoryFilter.addEventListener("change", applyFiltersAndRender);
searchInput.addEventListener("input", applyFiltersAndRender);
reloadBtn.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    loadCatalog();
});

// Carga inicial al abrir la aplicacion 
document.addEventListener("DOMContentLoaded", loadCatalog);