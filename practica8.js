function pedirNumero() {
    let numero;
    do {
        numero = parseInt(prompt("Ingrese un número entero del 0 al 10:"));
        if (isNaN(numero) || numero < 0 || numero > 10) {
            alert("Número incorrecto. Por favor introduzca un número entero entre 0 y 10.");
        }
    } while (isNaN(numero) || numero < 0 || numero > 10);
    return numero;
}

function obtenerFactorial(num) {
    let factorial = 1;
    for (let i = 1; i <= num; i++) {
        factorial *= i;
    }
    return factorial;
}

function calcularFactorial() {
    const numero = pedirNumero();
    const factorial = obtenerFactorial(numero);

    document.getElementById("resultado").textContent =
        `El factorial de ${numero} es ${factorial}.`;
}