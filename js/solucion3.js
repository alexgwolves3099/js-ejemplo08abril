
const txtNombre = document.querySelector("#txtNombre");
const txtCurso = document.querySelector("#txtCurso");
const txtNota1 = document.querySelector("#txtNota1");
const txtNota2 = document.querySelector("#txtNota2");
const txtNota3 = document.querySelector("#txtNota3");
const txtNota4 = document.querySelector("#txtNota4");
const txtNota5 = document.querySelector("#txtNota5");
const btnVerificar = document.querySelector("#btnVerificar");
const parrafoInformacion = document.querySelector("#parrafoInformacion");

function verificarPromedio(e){
    e.preventDefault();
    let promedio = (Number(txtNota1.value) + Number(txtNota2.value) + Number(txtNota3.value) + Number(txtNota4.value) + Number(txtNota5.value))/5;
    let curso = "curso: " + txtCurso.value; 
    let nombre = "nombre: " + txtNombre.value;  
    parrafoInformacion.innerHTML = "Curso: " + txtCurso.value + "<br>Nombre: " + txtNombre.value + "<br>Promedio: " + promedio;
    alert("Curso: " + txtCurso.value + " Nombre: " + txtNombre.value + " Promedio: " + promedio);
    console.log(promedio);
}

btnVerificar.addEventListener("click",verificarPromedio);