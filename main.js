onload = () =>{
    document.body.classList.remove("container");
    // Efecto de escritura lenta
    const texto = `Feliz cumpleaños, mi amor. Hoy celebro tu vida y la suerte de tenerte a mi lado. Gracias por llenar mis días de alegría, ternura y amor. Espero que este nuevo año te traiga mucha felicidad y que sigamos compartiendo momentos inolvidables juntos. Te amo muchísimo.`;
    const typedText = document.getElementById('typed-text');
    let i = 0;
    function escribir() {
        if (i < texto.length) {
            typedText.textContent += texto.charAt(i);
            i++;
            setTimeout(escribir, 20);
        }
    }
    escribir();
};
// Mensaje de la burbuja izquierda
    document.body.classList.remove("container");
    // Efecto de escritura lenta
    const texto = `Eres mi corazón 💙, la razón de mi alegría y mi paz. Gracias por existir y por llenar mi vida de amor.`;
    const typedText = document.getElementById('side-text');
    let i = 0;
    function escribir() {
        if (i < texto.length) {
            typedText.textContent += texto.charAt(i);
            i++;
            setTimeout(escribir, 20);
        }
    }
    escribir();