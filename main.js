//Variables
const slider = document.querySelector('.slider'); //Seleccionamos el Contenedor de la Imágenes y lo almacenamos en la variable.
const slide = document.querySelectorAll('.slide'); //Seleccionamos imagenes y las almacenamos en la variable creada.
const dotsContainer = document.querySelector('.dots-container'); // Seleccionamos los puntos de navegación y los almacenamos en la variable creada.
let currentIndex = 0; //Variable con indice cero(actual) que representaría la primera imágen.
let interval; // Variable para almacenar el intervalo de tiempo en que la imágen cambia automáticamente



slide.forEach((_, index) => {//Recorremos la lista de imágenes con forEach. El guión bajo es porque como no se usará ninguna imágen para itenar,
                            //solamente iterara por indice de cada imágen.
    const dot = document.createElement('div'); //Creamos una variable y le asignamos un nuevo elemento y la guardamos en la misma
    dot.classList.add('dot');//Le damos una clase (dot) alemento 'div'.
    dotsContainer.appendChild(dot);//Creamos los puntos para la navegacion de las imágenes con js

    
    if (index === 0) { //Creamos una condición para que en cada dot(punto) de navegación tenga un color cuando recorra cada imágen.
    dot.classList.add('active'); //Creamos una clase (active) para los puntos(dot)
    }

    dot.setAttribute('data-index', index); //A cada punto le creamos un atributo (data-index).
    dot.addEventListener('click', () => { //Al hacer click en cualquier punto nos lleva a esa imágen
        goToSlider(index); //Llamamos a la funcion goToSlider y la pasamos el indice
    })
})


function actuSlider() { //Creamos una funcion para hacer el tranlado horizontal(X) de las imágenes
    slider.style.transform = `translateX(${-currentIndex * 100}%)`;
    actuDots();
}

function siguienteSlide() { //Función para el boton recorra a la siguiente imagen.
    currentIndex = (currentIndex + 1) % slide.length;
    actuSlider(); //Llamamos a la funcion para actualizar slider.
}
function anteriorSlide() { //Función para que el boton vuelva a la imágen anterior.
    currentIndex = (currentIndex - 1 + slide.length) % slide.length;
    actuSlider(); //Llamamos a la funcion para actualizar slider.
}

function goToSlider(index) { //Función para que al precionar cualquier boton de navegación me lleve a esa imágen-
    currentIndex = index; //
    actuSlider();//Llamamos a la funcion para actualizar slider.
    resetInterval() //Llamamos a la función
}

function actuDots() { //Funcion para actualizar el punto cuando le damos click y cambia el color
    document.querySelectorAll('.dot').forEach((dot, index) => { 
        dot.classList.toggle('active', index === currentIndex);
    });
}

function autoSlide() { //Función para el slider automático.
    siguienteSlide(); //Llamamos a la función para recorrer las imagenes.
}

interval = setInterval(autoSlide, 5000); //Para que el slider se ejecute automaticamente durante un cierto tiempo.

function resetInterval() { //Funcion para resetear el tiempo(intervalo) de ejecucion del slider para evitar errores al navegar.
    clearInterval(interval); //Detiene el intervalo de ejecución atraves de la variable (interval).
    interval = setInterval(autoSlide, 3000); //Reinicia el intervalo y lo ejecuta de nuevo.
}

document.querySelector('.slider-container').addEventListener('click', resetInterval);//Ejecuta la funcion del intervalo y reinicia la flechas al hacer click.