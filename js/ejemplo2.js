
//crear elementos necesarios
const numValor = document.querySelector("#numValor");
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function ejecutar(e){
    e.preventDefault();
    //sqrt = raiz cuadrada
    let raiz = Math.sqrt(numValor.value);
    //pow(numero, exponente) es para elevar a una potencia
    let potencia = Math.pow(numValor.value,2);
    //tofixed permite indicar la cantidad de decimales a utilizar
    parrafoInformacion.innerHTML = "Número: " + numValor.value + "<br>Raiz cuadrada: " + raiz.toFixed(2)
        + "<br>Al cuadrado: " + potencia;
}


//establecer eventos y funciones
btnVerificar.addEventListener("click",ejecutar);
