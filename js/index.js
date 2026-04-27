const btnGenerar= document.querySelector("#btnGenerar");
const tdDesc = document.querySelector("#tdDescripcion");
const tdCarac = document.querySelector("#tdCaracter");
const divTabla = document.querySelector("#divTabla");
const tbody = document.querySelector("#tbody");

function generar(e){
    e.preventDefault();
    tdDesc.innerHTML="primer caracter";
    tdCarac.innerHTML="a";
}
function crearTabla(e){
    e.preventDefault();
    let table = '<table class="table table-striped">'+'<tr><td>hola</td></tr>'+'<tr><td>hola</td></tr>'+ '</table>';
    divTabla.innerHTML= table;
    
}
function agregarFilas(e){
    e.preventDefault();
    let filas = '<tr><td>hola</td><td>hola</td></tr>';
   tbody.innerHTML+=filas;

}

btnGenerar.addEventListener("click",agregarFilas);