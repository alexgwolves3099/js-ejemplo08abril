const txtNumero = document.querySelector("#txtNumero");
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");


function multiplicar(e){
    e.preventDefault();
     for (let i = 1; i <= 10; i++) {
     let i = numero * i;
        parrafoInformacion.innerHTML = "Número: " + 1; 
        console.log(i);
    }
}


btnVerificar.addEventListener("click",multiplicar);