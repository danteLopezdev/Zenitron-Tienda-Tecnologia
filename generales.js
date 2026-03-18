window.addEventListener('load', () => {
    const loader = document.getElementById('loader-container');
    
    // Le damos un pequeño delay para que no sea un parpadeo brusco
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); // Tiempo de la transición CSS
    }, 1000); 
});


//SALIDA DEL BOTON DE WHATSAPP
setTimeout(() => {
    const msg = document.getElementById('purchase-msg');
    if(msg) msg.classList.add('fade-out');
}, 5000);