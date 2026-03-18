import { 
    filtrarTodo, conteiner
} from './render_productos.js';

const searchInput = document.getElementById('searchInput');

// Escuchamos lo que el usuario escribe
searchInput.addEventListener('input', () => {
    const textoBusqueda = searchInput.value.toLowerCase().trim();
    
    // Aplicamos el filtro doble: por categoría y por texto
    filtrarTodo(textoBusqueda);
});

const searchConteiner = document.querySelector('.search-container');
const conteinerProductos = document.querySelector('.conteiner'); // Asegúrate que el punto esté ahí

searchConteiner.addEventListener('click', () => {
    // Ya no preguntamos por el target específico (la lupa)
    // Simplemente, si se clickea el área de búsqueda, bajamos a los productos
    if (conteinerProductos) {
        conteinerProductos.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
        
        // Bonus: Ponemos el foco en el input para que el usuario pueda escribir directo
        const input = document.getElementById('searchInput');
        if (input) input.focus();
    } else {
        console.error("Error: No encontré la clase .conteiner en el HTML");
    }
});
const filterBtn = document.getElementById('dropdown');
const dropdownMenu = document.querySelector('.dropdown-content')

// Abrir/Cerrar Dropdown
filterBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // IMPORTANTE: evita que el clic llegue al document y se cierre solo
    console.log("Click en filtrar detectado"); // Si ves esto en consola, el JS funciona
    dropdownMenu.classList.toggle('show');
     if (conteinerProductos) {
        conteinerProductos.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
});

// Cerrar menú al hacer click en cualquier otra parte
document.addEventListener('click', (e) => {
    if (!filterBtn.contains(e.target)) {
        dropdownMenu.classList.remove('show');
    }
});

