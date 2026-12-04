const boton = document.querySelector("button"); // Crea una constante que incluye el elemento <button>
const articles = document.querySelectorAll("article"); // Crea una constante que incluye las etiquetas <article >
const intro = document.getElementById("intro");  // Crea una constante que incluye el elemento cuya id es intro
const texto = document.querySelectorAll("p, li, h2, h3, h4, figcaption"); // Crea una constante que incluye las etiquetas p, li, h2, h3, h4 y figcaption
const indice = document.querySelector("nav"); // Crea una constante que incluye el elemento <nav>
const autor = document.getElementById("autor");  // Crea una constante que incluye el elemento cuya id es autor
const enlace = document.querySelectorAll("a"); // Crea una constante que incluye las etiquetas <a>
const entrada = document.querySelector("input"); // Crea una constante que incluye el elemento <input>
const saludo = document.getElementById("saludo");  // Crea una constante que incluye el elemento cuya id es saludo

entrada.addEventListener("input", function() { 
    if (entrada.value === "") {            // Función que hace que si el input de cuadro de texto tiene algo escrito lo escriba en el saludo y si no, no aparezca saludo
        saludo.innerText = "";
    }
    else {
    saludo.innerText = "Hola " + entrada.value + ", bienvenid@."; // Saluda con el texto escrito en el cuadro como nombre
    }
});

boton.addEventListener("click", modoOscuro);  // Si se hace click en el botón se ejecuta la función modoOscuro

function modoOscuro() {  // Función que crea un modo oscuro para la página, cambiando las clases a otras en las que los colores en css son distintos
    document.body.classList.toggle("bodyAlternativo"); // Cambia la clase del body a bodyAlternativo, lo que cambia la imagen de fondo
    boton.classList.toggle("botonAlternativo");  // Cambia la clase del botón a botonAlternativo, lo que cambia sus colores
    articles.forEach(article => {
        article.classList.toggle("modo-oscuro"); // Cambia la clase de todos los <article> a modo-oscuro, lo que cambia sus colores
    });
    indice.classList.toggle("modo-oscuro");  // Cambia la clase del índice a modo-oscuro, lo que cambia sus colores
    intro.classList.toggle("modo-oscuro");  // Cambia la clase de la introducción a modo-oscuro, lo que cambia sus colores
    autor.classList.toggle("modo-oscuro");  // Cambia la clase del apartado autor a modo-oscuro, lo que cambia sus colores
    enlace.forEach(a => {
        a.classList.toggle("modo-oscuro");  // Cambia la clase de todos los <a> a modo-oscuro, lo que cambia sus colores
    });
    texto.forEach(h2 => {
        h2.classList.toggle("modo-oscuro");  // Cambia la clase de todos los <h2> a modo-oscuro, lo que cambia sus colores
    });
    texto.forEach(h3 => {
        h3.classList.toggle("modo-oscuro");  // Cambia la clase de todos los <h3> a modo-oscuro, lo que cambia sus colores
    });
    texto.forEach(h4 => {
        h4.classList.toggle("modo-oscuro");  // Cambia la clase de todos los <h4> a modo-oscuro, lo que cambia sus colores
    });
    texto.forEach(p => {
        p.classList.toggle("modo-oscuro");  // Cambia la clase de todos los <p> a modo-oscuro, lo que cambia sus colores
    });
    texto.forEach(li => {
        li.classList.toggle("modo-oscuro"); // Cambia la clase de todos los <li> a modo-oscuro, lo que cambia sus colores
    });
}
