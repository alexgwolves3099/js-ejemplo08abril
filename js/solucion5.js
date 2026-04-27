const txtNumero1 = document.querySelector("#txtNumero1");
const txtNumero2 = document.querySelector("#txtNumero2");
const txtNumero3 = document.querySelector("#txtNumero3");
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function tipoNumero(e){
    e.preventDefault();
    let cantidad1 = Number(txtNumero1.value);
    let cantidad2 = Number(txtNumero2.value);
    let cantidad3 = Number(txtNumero3.value);
  

}



btnVerificar.addEventListener("click",tipoNumero);

