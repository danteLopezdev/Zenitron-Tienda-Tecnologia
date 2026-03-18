// Variables de estado y elementos del DOM
let productos = []; 
let productosFiltrados = []; 
let categoriaActual = "todos"; 
let productosVisibles = 15;
const incremento = 15;

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const main = document.querySelector('.main');
const section2 = document.querySelector('.section2');
const conteiner = document.createElement('ul');
conteiner.classList.add("conteiner");
const tituloConteiner = document.createElement('h2');
tituloConteiner.classList.add('titulo-conteiner');
tituloConteiner.textContent = 'Nuestra tienda';
tituloConteiner.id = 'conteiner'; 
section2.appendChild(tituloConteiner); // Lo añadimos al inicio
section2.appendChild(conteiner);

const dropdownMenu = document.getElementById('dropdownMenu');
const filterBtn = document.getElementById('filterBtn');

// Botón Ver Más
const btnVerMas = document.createElement("button");
btnVerMas.textContent = "Ver más productos";
btnVerMas.classList.add("btn-ver-mas");

// --- FUNCIONES CORE ---

const obtenerProductos = async () => {
    try {
        const productosGuardados = localStorage.getItem("productos");
        if (productosGuardados) {
            productos = JSON.parse(productosGuardados);
        } else {
            const respuesta = await fetch('productos.json', { cache: "no-store" }) ;
            if (!respuesta.ok) throw new Error(`Error: ${respuesta.status}`);
            productos = await respuesta.json();
            localStorage.setItem("productos", JSON.stringify(productos));
        }
    } catch (e) {
        console.error('Hubo un problema con el fetch:', e);
    }
};

function renderizarProductos(lista, esCargaMas = false) {
    if (!esCargaMas) {
        conteiner.innerHTML = '';
    }

    // Calculamos el rango a mostrar
    const inicio = esCargaMas ? (productosVisibles - incremento) : 0;
    const productosMostrar = lista.slice(inicio, productosVisibles);

    productosMostrar.forEach(producto => {
        const itemProducto = document.createElement('li');
        itemProducto.classList.add("item-producto");
        if (esCargaMas) itemProducto.classList.add("active");

        itemProducto.id = producto.id;
        itemProducto.innerHTML = `
            <img src="${producto.img}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>Precio: S/.${producto.precio}</p>
            <p>Stock: ${producto.stock}</p>
            <div class="cantidad-controls">
                <button class="btn-decrease" data-id="${producto.id}">−</button>
                <input type="number" class="cantidad-input" data-id="${producto.id}" value="1" min="1" max="${producto.stock}" readonly>
                <button class="btn-increase" data-id="${producto.id}">+</button>
            </div>
            <button class="agregar-carrito" data-id="${producto.id}">Agregar al carrito</button>
        `;
        conteiner.append(itemProducto);
    });

    // Lógica del botón "Ver más" basada en la lista actual (filtrada o completa)
    if (productosVisibles < lista.length) {
        if (!main.contains(btnVerMas)) main.append(btnVerMas);
    } else {
        btnVerMas.remove();
    }
}

function aplicarFiltro() {
    if (categoriaActual === "todos") {
        productosFiltrados = productos;
    } else {
        productosFiltrados = productos.filter(p => p.categoria === categoriaActual);
    }
    renderizarProductos(productosFiltrados);
}

// --- EVENTOS ---

// Abrir/Cerrar Dropdown
filterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('show');
});
const inputSearch = document.querySelector('#searchInput');
// Click en opción de filtro
dropdownMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        e.preventDefault();
        categoriaActual = e.target.getAttribute('data-category');
        productosVisibles = 15; // Resetear paginación al filtrar
        // 1. Limpiar el valor que el usuario escribió
        inputSearch.value = ""; 

        // 2. Opcional: Resetear el placeholder correctamente
        inputSearch.placeholder = "Buscar productos...";
        nullPfiltrado.innerHTML = '';

        filterBtn.textContent = `${e.target.textContent} ▼`;
        aplicarFiltro();
        dropdownMenu.classList.remove('show');
    }
});
// Seleccionamos el elemento donde irá el mensaje
const nullPfiltrado = document.getElementById('mensaje-busqueda');

function filtrarTodo(texto = "") {
    // 1. Filtrado por categoría
    let temporal = (categoriaActual === "todos") 
        ? productos 
        : productos.filter(p => p.categoria === categoriaActual);

    // 2. Filtrado por texto
    productosFiltrados = temporal.filter(p => 
        p.nombre.toLowerCase().includes(texto.toLowerCase())
    );

    // 3. Lógica de renderizado o mensaje de error
    if (productosFiltrados.length > 0) {
        // Si hay productos, limpiamos el mensaje de error y renderizamos
        nullPfiltrado.textContent = ""; 
        productosVisibles = 15;
        renderizarProductos(productosFiltrados);
    } else {
        // Si no hay productos, limpiamos el contenedor y mostramos el mensaje
        conteiner.innerHTML = ""; // Limpia los productos anteriores
        btnVerMas.remove();      // Quita el botón de ver más si existe
        nullPfiltrado.innerHTML = `
            <div class="no-results">
                <p>No se ha encontrado el producto: <strong>"${texto}"</strong></p>
                <span>Intenta con otra palabra o categoría.</span>
            </div>
        `;
    }
}
// Cerrar menú al hacer click fuera
document.addEventListener('click', () => dropdownMenu.classList.remove('show'));

// Evento Ver Más
btnVerMas.addEventListener("click", () => {
    btnVerMas.textContent = "Cargando...";
    setTimeout(() => {
        productosVisibles += incremento;
        renderizarProductos(productosFiltrados, true);
        btnVerMas.textContent = "Ver más productos";
    }, 300);
});

// --- INICIALIZACIÓN ---

const init = async () => {
    await obtenerProductos(); 
    productosFiltrados = productos; 
    renderizarProductos(productosFiltrados); 
};

init();

function guardarProductos(){
    localStorage.setItem("productos", JSON.stringify(productos));
}




export { productos, carrito, renderizarProductos, conteiner, main, obtenerProductos, guardarProductos,categoriaActual, productosVisibles, productosFiltrados,filtrarTodo};