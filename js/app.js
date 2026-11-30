// 1. Buscamos el botón en la página
var boton = document.getElementById("btn-modo");

// 2. Cuando se hace clic, agregamos o quitamos la clase "claro" del body
boton.addEventListener("click", function () {
    document.body.classList.toggle("claro");
});