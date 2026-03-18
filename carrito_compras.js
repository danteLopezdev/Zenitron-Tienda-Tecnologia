import { productos, renderizarProductos,  carrito , conteiner, main, guardarProductos, productosFiltrados, productosVisibles} from './render_productos.js';
// Cargar carrito desde localStorage
const carritoGuardado = localStorage.getItem("carrito");

if (carritoGuardado) {
    const datos = JSON.parse(carritoGuardado);

    carrito.length = 0;   // limpiar
    carrito.push(...datos);
}

//FUNCION LOCALSTORAGE GUARDARCARRITO
function guardarCarrito(){
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

const conteinerCarrito = document.createElement('ul');
conteinerCarrito.classList.add('carrito');
function renderCarritoVacio() {
        conteinerCarrito.innerHTML = `
            <button class='equis'>X</button>
            <h4>CARRITO DE COMPRAS</h4>
            <p>Tu carrito está triste, ¡llénalo!</p>
        `;
}

function renderCarrito (listaCarrito){
    if (listaCarrito.length === 0) {
        renderCarritoVacio();
        return;
    }

    conteinerCarrito.innerHTML = '';
    conteinerCarrito.innerHTML = `<button class='equis'>X </button>
                                <h4> CARRITO DE COMPRAS </h4>`;
    const totalDiv = document.createElement('div');
    let totalCarrito = 0;
    listaCarrito.forEach(producto =>{
    const infoOriginal = productos.find(p => p.id === producto.id);
    if(infoOriginal){
        const productoCarrito = document.createElement('li');
        let totalPorProducto = infoOriginal.precio * producto.cantidad;
        totalCarrito += totalPorProducto;
        productoCarrito.id = producto.id;
        productoCarrito.innerHTML = `
                            <div class="item-carrito">
                                <div class="infoProducto">
                                    <h3>${infoOriginal.nombre}</h3>
                                    <p>Precio: S/. ${infoOriginal.precio}</p>
                                    <p> Cantidad : ${producto.cantidad}</p>
                                    <p> SubTotal : S/. ${totalPorProducto}</p>
                                </div>
                                <div class="div-imgProductoCarrito">
                                    <img src="${infoOriginal.img}" class="imgProductoCarrito">
                                </div>
                            </div>
                            <div class="botones-carrito">
                                <div class="controles-cantidad">
                                    <button class="btn-masCarrito" data-id="${producto.id}">+</button>
                                    <button class="btn-menosCarrito" data-id="${producto.id}">-</button>
                                </div>
                                <button class="btn-eliminar" data-id="${producto.id}">Eliminar</button>
                            </div>`;
        conteinerCarrito.append(productoCarrito);
    }
    })
    totalDiv.innerHTML= `<p> Total a pagar : S/. ${totalCarrito}</p>`;
    conteinerCarrito.append(totalDiv);
    const btnComprar = document.createElement('button');
    btnComprar.className = 'btn-comprar';
    btnComprar.textContent = 'Finalizar Compra';
    conteinerCarrito.append(btnComprar);
}
const pantallaCarrito = document.querySelector('.pantallaCarrito');
pantallaCarrito.append(conteinerCarrito);
renderCarrito(carrito);

const btnCarrito = document.querySelector('.btn-carrito');
const contadorCarrito = document.querySelector('.contador');
let cantidadProductosCarrito = carrito.reduce((acc, p) => acc + p.cantidad, 0);
contadorCarrito.textContent = cantidadProductosCarrito;

//MODAL 1
const overlayModal = document.querySelector('.overlay-modal');
const modal1 = document.createElement('div');
modal1.classList.add('modal1');
function renderModal (nombreProducto){
    modal1.innerHTML = `<button class="equis-modal">X</button>
                        <p> Lo sentimos, el producto ${nombreProducto} esta agotado o haz seleccionado el máximo de stock del producto.</p>
                        <button class="button-continuar-compra">Continuar comprando</button>`;
    modal1.style.display = 'block';
    overlayModal.style.display = 'block';
    overlayModal.append(modal1);
}

// EVENTOS DEL MODAL 1
modal1.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(e.target.classList.contains('equis-modal')){
        overlayModal.style.display = 'none';
        modal1.style.display = 'none';
    }
    if(e.target.classList.contains('button-continuar-compra')){
        overlayModal.style.display = 'none';
        modal1.style.display = 'none';
    }
})

//MODAL 2
const modal2 = document.createElement('div');
modal2.classList.add('modal1');
function renderModal2 (){
    modal2.innerHTML = `<button class="equis-modal">X</button>
                        <p>¡Gracias por tu compra! Tu pedido está en camino. </p>
                        <button class="button-continuar-compra">Continuar comprando</button>`;
    modal2.style.display = 'block';
    overlayModal.style.display = 'block';
    overlayModal.append(modal2);
}

// EVENTOS DEL MODAL 2
modal2.addEventListener('click', (e)=>{
    e.stopPropagation();
    if(e.target.classList.contains('equis-modal')){
        overlayModal.style.display = 'none';
        modal2.style.display = 'none';
    }
    if(e.target.classList.contains('button-continuar-compra')){
        overlayModal.style.display = 'none';
        modal2.style.display = 'none';
    }
})

//MODAL 3 - NOTIFICACIONES
function mostrarNotificacion(mensaje){

    const contenedor = document.getElementById("notificacion-carrito");

    const toast = document.createElement("div");
    toast.classList.add("toast");
    toast.textContent = mensaje;

    contenedor.appendChild(toast);

    setTimeout(()=>{
        toast.remove();
    },500);
}
//EVENTOS DEL CARRITO

conteiner.addEventListener('click', (e) =>{
    const id = Number(e.target.dataset.id);
    const productoOriginal = productos.find(p => Number(p.id)=== id);
    //BOTON MENOS
    if(e.target.classList.contains('btn-decrease')){
        const input = e.target.nextElementSibling;
        let val = Number(input.value);
        if(val > 1){
            input.value = val -1;
        }
    }
    //BOTON MAS
    if(e.target.classList.contains('btn-increase')){
        const input = e.target.previousElementSibling;
        const stock = productos.find(p => Number(p.id) === id)?.stock || 0;
        let val = Number(input.value);
        if(val < stock){
            input.value = val + 1;
        }
    }

    //BOTON AGREGAR AL CARRITO
    if (e.target.classList.contains('agregar-carrito')) {
        if (!productoOriginal || productoOriginal.stock <= 0) {
        //MODAL 1
        overlayModal.style.display = 'block';
        renderModal(productoOriginal.nombre);
        return;
        }

        const input = e.target.closest('.item-producto').querySelector('.cantidad-input');
        const cantidadSeleccionada = Number(input.value);

        // Validar que no exceda el stock
        if (cantidadSeleccionada > productoOriginal.stock) {
            alert(`Solo hay ${productoOriginal.stock} unidades disponibles.`);
            return;
        }

        // Actualizar carrito
        const productoExiste = carrito.find(p => p.id === id);
        if (productoExiste) {
            productoExiste.cantidad += cantidadSeleccionada;

        } else {
            carrito.push({ id: id, cantidad: cantidadSeleccionada });
        }

        // Actualizar stock y UI
        productoOriginal.stock -= cantidadSeleccionada;
        guardarProductos();
        cantidadProductosCarrito += cantidadSeleccionada;
        contadorCarrito.textContent = cantidadProductosCarrito;

        // Re-renderizar
        mostrarNotificacion("🛒 Producto agregado al carrito");
        renderCarrito(carrito);
        renderizarProductos(productosFiltrados);
        guardarCarrito();
    }
    
});

btnCarrito.addEventListener('click', () => {
    pantallaCarrito.classList.add('activo');
    conteinerCarrito.classList.add('active');
    main.classList.add('main-blocked');
});


pantallaCarrito.addEventListener('click', () => {
    pantallaCarrito.classList.remove('activo');
    conteinerCarrito.classList.remove('active');
    main.classList.remove('main-blocked');
});


conteinerCarrito.addEventListener("click", (e)=>{
    e.stopPropagation();

    //BOTON EQUIS SALIR DEL CARRITO

    if(e.target.classList.contains('equis')){
        conteinerCarrito.classList.remove("active");
        main.classList.remove("main-blocked"); 
        pantallaCarrito.classList.remove('activo');
    }


    //BOTON ELIMINAR PRODUCTO DEL CARRITO

    else if (e.target.classList.contains('btn-eliminar')) {
        const id = Number(e.target.dataset.id);
        
        // 1. Encontrar el producto en el carrito
        const indice = carrito.findIndex(p => p.id === id);
        const productoEnCarrito = carrito[indice];

        // 2. Devolver la cantidad al stock original
        const productoOriginal = productos.find(p => p.id === id);
        if (productoOriginal) {
            productoOriginal.stock += productoEnCarrito.cantidad;
            guardarProductos();
        }

        // 3. Restar del contador global del botón carrito
        cantidadProductosCarrito -= productoEnCarrito.cantidad;
        contadorCarrito.textContent = cantidadProductosCarrito;

        // 4. Eliminar del array carrito
        carrito.splice(indice, 1);
        // 5. Guardar cambios
        guardarCarrito();
        // 6. Re-renderizar todo para que los cambios se vean
        renderCarrito(carrito);
        renderizarProductos(productosFiltrados);
        
        
    }



    //BOTON MAS CARRITO

    else if(e.target.classList.contains('btn-masCarrito')){
        const id = Number(e.target.dataset.id); 
        
        const productoOriginal = productos.find(p => Number(p.id) === id);
        const productoEnCarrito = carrito.find(p => Number(p.id) === id);

        if (productoOriginal && productoOriginal.stock > 0) {
            
            // Aumentar cantidad en carrito
            productoEnCarrito.cantidad += 1;
            
            // DISMINUIR el stock en el array principal (Esto hace que baje el número en la tienda)
            productoOriginal.stock -= 1;

            // Actualizar el total de la burbuja del carrito
            cantidadProductosCarrito += 1;
            contadorCarrito.textContent = cantidadProductosCarrito;

            // 4. Guardar los cambios en LocalStorage
            guardarProductos();
            guardarCarrito();

            // 5. Refrescar la interfaz para que los números cambien en pantalla
            renderCarrito(carrito);
            renderizarProductos(productosFiltrados);

        } else {
            // Si el stock es 0 o el producto no se encuentra
            renderModal(productoOriginal.nombre);
        }
    }



    //BOTON MENOS CARRITO

     else if(e.target.classList.contains('btn-menosCarrito')){
        const id = Number(e.target.dataset.id); 

        const productoOriginal = productos.find(p => Number(p.id) === id);
        const productoEnCarrito = carrito.find(p => Number(p.id) === id);

        if (productoEnCarrito && productoEnCarrito.cantidad > 1) {
            // 1. Restamos 1 a la cantidad en el carrito
            productoEnCarrito.cantidad -= 1;
            
            // 2. DEVOLVEMOS 1 al stock de la tienda (porque el usuario ya no lo quiere)
            productoOriginal.stock += 1;

            // 3. Actualizamos la burbuja global
            cantidadProductosCarrito -= 1;
            contadorCarrito.textContent = cantidadProductosCarrito;

            // 4. Guardar y Refrescar
            guardarProductos();
            guardarCarrito();
            renderCarrito(carrito);
            renderizarProductos(productosFiltrados);

        } else {
            // Si la cantidad es 1 y presionan "-", lo ideal es preguntar si desea eliminarlo
            // o simplemente no hacer nada para evitar cantidades de 0 o negativas.
            console.log("Mínimo 1 unidad. Usa el botón 'Eliminar' para quitarlo.");
        }
    }


    //BOTON COMPRAR CARRITO

    else if (e.target.classList.contains('btn-comprar')) {
        renderModal2();
        pantallaCarrito.classList.remove('activo');
        main.classList.remove("main-blocked"); 
        // 1. Vaciar el array del carrito
        carrito.length = 0; 
        localStorage.removeItem('carrito');
        // 2. Resetear el contador global
        cantidadProductosCarrito = 0;
        contadorCarrito.textContent = 0;
        
        // 3. Opcional: Si quieres que el stock se quede como está (ya lo descontaste al agregar), 
        // solo renderizamos el carrito vacío.
        renderCarrito(carrito);
        // 4. Cerrar el carrito automáticamente tras la compra
        conteinerCarrito.classList.remove("active");
        productosVisibles = 15;
        renderizarProductos(productosFiltrados);
    }
});