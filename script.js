
// Buscamos los elementos HTML que necesitamos.

const readButton = document.getElementById("readButton");

const letter = document.getElementById("carta");


// Cuando el usuario presione el botón...

readButton.addEventListener("click", function() {

    // Hacemos visible la carta.

    letter.classList.add("visible");


    // Desplazamos la pantalla hasta la carta.

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
