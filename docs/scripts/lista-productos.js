const products = [
    { id: 1, imagen: 'imagenes/lampara4.jpg', nombre: 'BLACK NOVELTY FLOOR LAMP', precio: '$800', genero: '', categoria: 'MEDIUM' },
    { id: 2, imagen: 'imagenes/project-4.jpg', nombre: 'MUUTO FLOOR LAMP', precio: '$200', genero: 'Unisex', categoria: 'LOW' },
    { id: 3, imagen: 'imagenes/lampara8.jpg', nombre: 'QUITANI FLOOR LAMP', precio: '$500', genero: 'Hombre', categoria: 'BASIC' },
    { id: 4, imagen: 'imagenes/lampara3papunasa.jpg', nombre: 'DARKEY FLOOR LAMP', precio: '$3000', genero: 'Unisex', categoria: 'PREMIUM' },
    { id: 5, imagen: 'imagenes/LAMP5.jpg', nombre: 'PULL FLOOR LAMP', precio: '$750', genero: 'Unisex', categoria: 'MEDIUM' },
    { id: 6, imagen: 'imagenes/LAMP6.jpg', nombre: 'POST FLOOR LAMP', precio: '$1150', genero: 'Mujer', categoria: 'PREMIUM' },
    { id: 7, imagen: 'imagenes/LAMP7.png', nombre: 'LEAF FLOOR LAMP', precio: '$640', genero: 'Hombre', categoria: 'MEDIUM' },
    { id: 8, imagen: 'imagenes/LAMP8.PNG', nombre: 'TIP WALL LAMP', precio: '$315', genero: 'Hombre', categoria: 'MEDIUM' },
];

let currentCategory = 'all';
let selectedGenders = [];

// Función para cargar los productos
function displayProducts(products) {
    const productContainer = document.getElementById('productContainer');
    const productCount = document.getElementById('productCount');
    productContainer.innerHTML = '';

    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product');
        productElement.innerHTML = `
            <a href="producto.html">
                <img src="${product.imagen}" alt="${product.nombre}">
            </a>
            <br></br>
            <h3>${product.nombre}</h3>
            <p class="precio">Precio: ${product.precio}</p>
            <br></br>
            <br></br>
            
            <div class="overlay">
                <button class="comprar-btn" onclick="addToCart({ 
                    id: ${product.id}, 
                    nombre: '${product.nombre}', 
                    precio: '${product.precio}', 
                    imagen: '${product.imagen}', 
                    genero: '${product.genero}', 
                    quantity: 1 
                })">Comprar</button>
            </div>
        `;
        productContainer.appendChild(productElement);
    });

    // Actualizar el contador de productos
    productCount.textContent = `Productos: ${products.length}`;
}

function filterProductsByCategory(category) {
    currentCategory = category;
    filterProducts();
}

function filterProducts() {
    let filteredProducts = products;

    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.categoria === currentCategory);
    }

    if (selectedGenders.length > 0) {
        filteredProducts = filteredProducts.filter(product => selectedGenders.includes(product.genero));
    }

    displayProducts(filteredProducts);
}

function sortProducts() {
    const sortValue = document.getElementById('sortProducts').value;
    let sortedProducts;

    if (currentCategory === 'all' && selectedGenders.length === 0) {
        sortedProducts = [...products];
    } else {
        sortedProducts = products.filter(product => (currentCategory === 'all' || product.categoria === currentCategory) && (selectedGenders.length === 0 || selectedGenders.includes(product.genero)));
    }

    if (sortValue === 'priceHigh') {
        sortedProducts.sort((a, b) => parseFloat(b.precio.substring(1)) - parseFloat(a.precio.substring(1)));
    } else if (sortValue === 'priceLow') {
        sortedProducts.sort((a, b) => parseFloat(a.precio.substring(1)) - parseFloat(b.precio.substring(1)));
    }

    displayProducts(sortedProducts);
}

document.getElementById('sortProducts').addEventListener('change', sortProducts);

document.querySelectorAll('.category-link').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const category = event.target.dataset.category;
        filterProductsByCategory(category);
    });
});

document.querySelectorAll('.gender-filter').forEach(checkbox => {
    checkbox.addEventListener('change', (event) => {
        const value = event.target.value;
        if (event.target.checked) {
            selectedGenders.push(value);
        } else {
            selectedGenders = selectedGenders.filter(gender => gender !== value);
        }
        filterProducts();
    });
});

// Evento para el botón "Borrar los Filtros"
document.getElementById('clearFilters').addEventListener('click', () => {
    currentCategory = 'all';
    selectedGenders = [];
    document.querySelectorAll('.gender-filter').forEach(checkbox => checkbox.checked = false);
    filterProducts();
});

window.onload = () => {
    displayProducts(products);
};


document.addEventListener('DOMContentLoaded', () => {
    const filterTitle = document.querySelector('#filters h3');
    const filterOptions = document.querySelector('#filters .filter-options');
    const clearFiltersButton = document.getElementById('clearFilters');

    filterTitle.addEventListener('click', () => {
        if (filterOptions.classList.contains('show')) {
            filterOptions.classList.remove('show');
            filterOptions.style.maxHeight = null;
            filterOptions.style.opacity = 0;
        } else {
            filterOptions.classList.add('show');
            filterOptions.style.maxHeight = filterOptions.scrollHeight + 'px';
            filterOptions.style.opacity = 1;
        }
    });

    clearFiltersButton.addEventListener('click', () => {
        filterOptions.classList.remove('show');
        filterOptions.style.maxHeight = null;
        filterOptions.style.opacity = 0;
        // Aquí puedes añadir la lógica para limpiar los filtros seleccionados si es necesario
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.input-container .input');

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        filterProductsBySearch(searchTerm);
    });
});

function filterProductsBySearch(searchTerm) {
    const filteredProducts = products.filter(product => 
        product.nombre.toLowerCase().includes(searchTerm) || 
        product.categoria.toLowerCase().includes(searchTerm) || 
        product.genero.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
}