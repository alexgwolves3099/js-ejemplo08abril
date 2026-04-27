document.getElementById('formularioNumeros').addEventListener('submit', function(event) {
    event.preventDefault(); // Evitamos que la página se recargue

    // Obtener los valores ingresados en el formulario y convertirlos a número
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const n3 = parseFloat(document.getElementById('num3').value);

    // Guardar los números en un arreglo para facilitar el ordenamiento
    const numeros = [n1, n2, n3];

    // Ordenar el arreglo de menor a mayor
    numeros.sort(function(a, b) {
        return a - b;
    });

    // Extraer los valores ya ordenados
    const menor = numeros[0];
    const medio = numeros[1];
    const mayor = numeros[2];

    // Mostrar el resultado en un cuadro de alerta
    alert(`Resultados:\nMayor: ${mayor}\nMedio: ${medio}\nMenor: ${menor}`);
});
