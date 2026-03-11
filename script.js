const list = document.querySelectorAll('.list');
const indicator = document.querySelector('.indicator');
const navigation = document.querySelector('.navigation');

// Función para mover el círculo verde a un elemento específico
function moveIndicator(element) {
    const itemWidth = 70; // Ancho de cada li
    const index = Array.from(list).indexOf(element);
    indicator.style.transform = `translateX(${itemWidth * index}px)`;
}

list.forEach((item) => {
    // 1. Cuando el mouse entra en un icono
    item.addEventListener('mouseenter', function() {
        // Quitamos el estado visual de los demás
        list.forEach(li => li.classList.remove('hover-active'));
        // Movemos el indicador
        moveIndicator(this);
        // Añadimos clase temporal para subir el icono
        this.classList.add('hover-active');
    });

    // 2. Cuando se hace clic (se queda fijo ahí)
    item.addEventListener('click', function() {
        list.forEach(li => li.classList.remove('active'));
        this.classList.add('active');
    });
});

// 3. Cuando el mouse sale de toda la barra, regresa al icono seleccionado (active)
navigation.addEventListener('mouseleave', () => {
    const activeItem = document.querySelector('.list.active');
    list.forEach(li => li.classList.remove('hover-active'));
    if (activeItem) {
        moveIndicator(activeItem);
    }
});

// Inicializar la posición en el elemento activo al cargar
window.onload = () => {
    const activeItem = document.querySelector('.list.active');
    if (activeItem) moveIndicator(activeItem);
};