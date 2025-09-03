document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('product-form');
    const productList = document.getElementById('product-list');

    // Función para obtener los productos del servidor
    async function fetchProducts() {
        try {
            // El navegador le pide la lista de productos al servidor
            const response = await fetch('http://localhost:3000/api/products');
            const products = await response.json();
            
            // Limpia la lista y muestra los productos que el servidor le dio
            productList.innerHTML = '';
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <img src="${product.image || 'https://via.placeholder.com/250x200?text=Sin+Imagen'}" alt="${product.name}">
                    <h4>${product.name}</h4>
                    <p><strong>Precio:</strong> ${product.price}</p>
                    <p>${product.description || 'Sin descripción'}</p>
                    <p><strong>Contacto:</strong> ${product.contact || 'No disponible'}</p>
                `;
                productList.appendChild(productCard);
            });
        } catch (error) {
            console.error('Error al obtener los productos:', error);
        }
    }

    // Manejo del formulario para enviar el producto al servidor
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const newProduct = {
            name: document.getElementById('product-name').value.trim(),
            price: document.getElementById('product-price').value.trim(),
            description: document.getElementById('product-description').value.trim(),
            image: document.getElementById('product-image').value.trim(),
            contact: document.getElementById('product-contact').value.trim()
        };

        try {
            // El navegador le envía los datos del producto al servidor
            await fetch('http://localhost:3000/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newProduct)
            });

            // Vuelve a obtener la lista de productos para mostrar el nuevo
            form.reset();
            fetchProducts();
        } catch (error) {
            console.error('Error al enviar el producto:', error);
        }
    });

    // Carga los productos al iniciar la página
    fetchProducts();
});