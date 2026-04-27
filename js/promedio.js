document.getElementById('formularioPromedio').addEventListener('submit', function(event) {
    event.preventDefault(); // Evitamos que la página se recargue al enviar el formulario

    // Obtener los valores ingresados en el formulario
    const nombre = document.getElementById('nombre').value;
    const curso = document.getElementById('curso').value;
    
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);
    const nota3 = parseFloat(document.getElementById('nota3').value);
    const nota4 = parseFloat(document.getElementById('nota4').value);
    const nota5 = parseFloat(document.getElementById('nota5').value);

    // Calcular el promedio sumando las 5 notas y dividiendo entre 5
    const promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;

    // Mostrar cuadro de alerta con el resultado
    alert(`Curso: ${curso}\nNombre: ${nombre}\nPromedio Obtenido: ${promedio.toFixed(2)}`);
});
