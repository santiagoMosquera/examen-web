// =========================
// Datos (arreglos)
// =========================
let vendedores = [
  { cedula:"1714616123",nombre: "Santiago", apellido: "Mosquera", ventas:10, nivel:""},
  { cedula:"1708934242",nombre: "Paúl", apellido: "Torres", ventas:12, nivel:""},
];

let vendedoresVIP = [
    { cedula:"0720304056",nombre: "Josselyn", apellido: "Pillajo", ventas:17, nivel:"oro"},
    { cedula:"1945504089",nombre: "Alexandra", apellido: "Analuisa", ventas:10, nivel:"bronce"},

];

inicializar=function(){
  pintarListaVendedores();
}

pintarListaVendedores=function(){
  let cmpLista = document.getElementById("listaVendedores");
  let contenido = "<ul>";
  let LisVendedores;
  for ( let a=0; a<vendedores.length; a++){
    LisVendedores=vendedores[a];

    contenido += "<li>"
    +LisVendedores.cedula + " | "
    +LisVendedores.nombre + LisVendedores.apellido + " | Ventas: "
    +LisVendedores.ventas +
    "</li>";
  }

  contenido += "</ul>";

  cmpLista.innerHTML = contenido;
  mostrarHtmlEnDiv("contenedorIzquierda",contenido);
}


// =========================
// Búsqueda / movimiento
// =========================
function limpiarBusqueda() {
  indiceEncontrado = -1;
  btnMover.disabled = true;
  resultadoBusquedaEl.innerHTML = "<span class='muted'>Sin búsqueda aún</span>";
  telefonoBuscarEl.value = "";
}




