function efectoEscrituraInfinita() {
    const textoElemento = document.getElementById('typewriter');
    const palabra = "Zenitron";
    let letraIndex = 0;
    let esBorrando = false;

    function type() {
        const currentText = palabra.substring(0, letraIndex);
        textoElemento.textContent = currentText;

        let typeSpeed = esBorrando ? 80 : 150;

        if (!esBorrando && letraIndex < palabra.length) {
            letraIndex++;
        } else if (esBorrando && letraIndex > 0) {
            letraIndex--;
        } else if (!esBorrando && letraIndex === palabra.length) {
            esBorrando = true;
            typeSpeed = 2000;
        } else if (esBorrando && letraIndex === 0) {
            esBorrando = false;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

document.addEventListener('DOMContentLoaded', efectoEscrituraInfinita);

// FUNCION SLIDER
function Carrusel() {
    const track = document.querySelector('.carousel-track');
    let images = document.querySelectorAll('.section_div-img');
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    const carouselContainer = document.querySelector('.carousel-container');
    const gap = 10;

    const firstClone = images[0].cloneNode(true);
    const lastClone = images[images.length - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, images[0]);

    const allItems = document.querySelectorAll('.section_div-img');
    const totalRealImages = images.length;

    let currentIndex = 1;
    let imageWidth = -1; // -1 para que la primera llamada del ResizeObserver siempre pase
    let isDragging = false;
    let startX = 0;
    let autoPlayInterval;
    let initialized = false;

    // ResizeObserver maneja TANTO la inicialización como los resizes posteriores
    // Al llamar .observe(), el navegador dispara el callback con el tamaño actual
    // sin necesidad de leer offsetWidth manualmente (lo cual fuerza un reflow)
    const resizeObserver = new ResizeObserver(entries => {
        const newWidth = entries[0].contentRect.width;
        if (newWidth === imageWidth) return;
        imageWidth = newWidth;

        requestAnimationFrame(() => {
            allItems.forEach(img => {
                img.style.minWidth = `${imageWidth}px`;
            });
            track.style.transition = 'none';
            moveCarousel(currentIndex);
            if (!initialized) {
                initialized = true;
                startAutoPlay();
            }
        });
    });

    function moveCarousel(index) {
        currentIndex = index;
        const translateX = -currentIndex * (imageWidth + gap);
        track.style.transform = `translateX(${translateX}px)`;
        updateIndicators();
    }

    track.addEventListener('transitionend', () => {
        if (allItems[currentIndex] === firstClone) {
            track.style.transition = 'none';
            currentIndex = 1;
            moveCarousel(currentIndex);
        }
        if (allItems[currentIndex] === lastClone) {
            track.style.transition = 'none';
            currentIndex = allItems.length - 2;
            moveCarousel(currentIndex);
        }
    });

    function updateIndicators() {
        let dotIndex = currentIndex - 1;
        if (currentIndex === 0) dotIndex = totalRealImages - 1;
        if (currentIndex === allItems.length - 1) dotIndex = 0;
        indicators.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === dotIndex);
        });
    }

    for (let i = 0; i < totalRealImages; i++) {
        const indicator = document.createElement('div');
        indicator.classList.add('carousel-indicator');
        indicator.addEventListener('click', () => {
            track.style.transition = 'transform 0.8s ease-in-out';
            moveCarousel(i + 1);
        });
        indicatorsContainer.appendChild(indicator);
    }
    const indicators = document.querySelectorAll('.carousel-indicator');

    track.addEventListener('touchstart', (e) => {
        stopAutoPlay();
        isDragging = true;
        startX = e.touches[0].clientX;
        track.style.transition = 'none';
    });

    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const deltaX = e.touches[0].clientX - startX;
        track.style.transform = `translateX(${-currentIndex * (imageWidth + gap) + deltaX}px)`;
    });

    track.addEventListener('touchend', (e) => {
        isDragging = false;
        const deltaX = e.changedTouches[0].clientX - startX;
        track.style.transition = 'transform 0.5s ease-out';
        if (Math.abs(deltaX) > imageWidth * 0.15) {
            moveCarousel(deltaX > 0 ? currentIndex - 1 : currentIndex + 1);
        } else {
            moveCarousel(currentIndex);
        }
        startAutoPlay();
    });

    function startAutoPlay() {
        stopAutoPlay();
        if (window.innerWidth > 768) {
            autoPlayInterval = setInterval(() => {
                track.style.transition = 'transform 0.8s ease-in-out';
                moveCarousel(currentIndex + 1);
            }, 1500);
        }
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    function handleVisibility() {
        if (document.hidden) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    }

    document.addEventListener('visibilitychange', handleVisibility);

    setTimeout(() => {
        stopAutoPlay();
        resizeObserver.disconnect();
        document.removeEventListener('visibilitychange', handleVisibility);
    }, 5000);

    // Iniciar observación — el callback se dispara solo con el tamaño inicial
    // SIN leer offsetWidth (eso causaba el forced reflow)
    resizeObserver.observe(carouselContainer);
}

document.addEventListener('DOMContentLoaded', () => {
    Carrusel();
});


// ACORDEÓN — 100% con clases CSS, cero lecturas de geometría
document.addEventListener("DOMContentLoaded", () => {
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(button => {
        const content = button.nextElementSibling;
        if (button.classList.contains('activeAcordeon')) {
            content.classList.add('abierto');
        }
        button.addEventListener('click', () => {
            button.classList.toggle('activeAcordeon');
            button.nextElementSibling.classList.toggle('abierto');
        });
    });
});