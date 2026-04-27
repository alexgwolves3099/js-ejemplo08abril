const txtNumero = document.querySelector("#txtNumero");
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function claseNumero(e){
    e.preventDefault();
    let tipo = Number(txtNumero.value);
    if (tipo > 0) {
        parrafoInformacion.innerHTML = "El numero es POSITIVO";  
    }else if (tipo < 0) {
        parrafoInformacion.innerHTML = "El numero es NEGATIVO";
    }else {
        parrafoInformacion.innerHTML = "El numero es NEUTRO";
    }
}

btnVerificar.addEventListener("click",claseNumero);