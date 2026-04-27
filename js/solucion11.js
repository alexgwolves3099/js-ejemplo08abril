document.addEventListener('DOMContentLoaded', () => {
    const btnGenerar = document.getElementById('btnGenerar');
    const inputNumero = document.getElementById('numero');
    const divResultado = document.getElementById('resultado');
    const containerResultado = document.getElementById('resultadoContainer');

    btnGenerar.addEventListener('click', () => {
        const valor = parseInt(inputNumero.value, 10);

        // Validar si es un número válido y mayor a 0
        if (isNaN(valor) || valor < 1) {
            alert('Por favor, ingresa un número mayor o igual a 1.');
            inputNumero.focus();
            return;
        }

        // Generar la secuencia de números
        let secuencia = [];
        for (let i = 1; i <= valor; i++) {
            secuencia.push(i);
        }

        // Mostrar la secuencia en formato de texto separada por comas
        divResultado.textContent = secuencia.join(', ');
        
        // Quitar la clase de ocultar y mostrar con transición o de golpe (Bootstrap d-none)
        containerResultado.classList.remove('d-none');
    });

    // Permitir "Enter" para generar
    inputNumero.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            btnGenerar.click();
        }
    });
});
