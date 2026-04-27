const numCatetoa = document.querySelector("#numCatetoa");
const numCatetob = document.querySelector("#numCatetob");
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function verificarHipotenusa(e){
    e.preventDefault();
    let raiz = Math.sqrt(Math.pow(numCatetoa.value,2) + Math.pow(numCatetob.value,2));

    parrafoInformacion.innerHTML = "Hipotenusa: " + raiz;
}


//establecer el evento clic para el boton e indicar la funcion que se ejecutara
btnVerificar.addEventListener("click",verificarHipotenusa);