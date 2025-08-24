document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.carousel');
    const nextButton = document.querySelector('.carousel-control.next');
    const prevButton = document.querySelector('.carousel-control.prev');
    let currentIndex = 0;
    const productos = [
        { imagen: 'imagenes/lampara4.jpg', nombre: 'BLACK NOVELTY FLOOR LAMP', precio: '$800', genero: '' },
        { imagen: 'imagenes/LAMP6.jpg', nombre: 'POST FLOOR LAMP', precio: '$1150', genero: '' },
        { imagen: 'imagenes/LAMP5.jpg', nombre: 'PULL FLOOR LAMP', precio: '$750', genero: '' },
        { imagen: 'imagenes/LAMP7.PNG', nombre: 'LEAF FLOOR LAMP', precio: '$640', genero: '' },
        { imagen: 'imagenes/LAMP8.PNG', nombre: 'TIP WALL LAMP', precio: '$315', genero: '' }
    ];

    function llenarProductosEnCarrusel() {
        carousel.innerHTML = ''; // Limpiar contenido anterior
    
        productos.forEach(producto => {
            const productoHTML = `
                <div class="carousel-item">
                    <a href="producto.html">
                        <img src="${producto.imagen}" alt="">
                    </a>
                    <h3>${producto.nombre}</h3>
                    <p>${producto.precio}</p>
                    <p>${producto.genero}</p>
                </div>
            `;
            carousel.innerHTML += productoHTML;
        });
    }
    

    function moveToNextItem() {
        currentIndex = (currentIndex + 1) % productos.length;
        const offset = -currentIndex * 33.33; // Ancho de cada producto
        carousel.style.transition = 'transform 0.5s ease';
        carousel.style.transform = `translateX(${offset}%)`;
    }

    function moveToPreviousItem() {
        currentIndex = (currentIndex - 1 + productos.length) % productos.length;
        const offset = -currentIndex * 33.33; // Ancho de cada producto
        carousel.style.transition = 'transform 0.5s ease';
        carousel.style.transform = `translateX(${offset}%)`;
    }

    nextButton.addEventListener('click', moveToNextItem);
    prevButton.addEventListener('click', moveToPreviousItem);

    setInterval(moveToNextItem, 5000); // Mueve al siguiente ítem cada 5 segundos

    // Llenar el carrusel inicialmente
    llenarProductosEnCarrusel();
});
